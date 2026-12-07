import PersonalProfile from "../model/personalProfileModel.js";
import PersonalGoal from "../model/personalGoalModel.js";

// @desc    Get the user's personal profile
export const getProfile = async (req, res) => {
  try {
    // We find the profile that belongs to the logged-in user (req.user._id comes from the 'protect' middleware)
    const profile = await PersonalProfile.findOne({ userId: req.user._id });

    if (!profile) {
      // If no profile exists, create a blank one for this user
      const newProfile = await PersonalProfile.create({
        userId: req.user._id,
        monthlyIncome: 0,
        fixedCharges: [],
      });
      return res.status(201).json(newProfile);
    }

    res.json(profile);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error fetching profile:", error);
  }
};

// @desc    Update the user's personal profile (Salary, Fixed Charges)
export const updateProfile = async (req, res) => {
  try {
    const { monthlyIncome, fixedCharges } = req.body;

    // Find the profile and update it with the new data.
    // { new: true } returns the updated document.
    // { upsert: true } means if it doesn't exist, create it.
    const profile = await PersonalProfile.findOne({ userId: req.user._id });

    if (profile) {
      profile.monthlyIncome = monthlyIncome;
      profile.fixedCharges = fixedCharges;

      const updatedProfile = await profile.save();
      res.json(updatedProfile);
    } else {
      res.status(404).json({ message: "Profile not found" });
    }
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error updating profile:", error);
  }
};

// @desc    Get all goals for a user
export const getGoals = async (req, res) => {
  try {
    const goals = await PersonalGoal.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });
    res.json(goals);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error fetching goals:", error);
  }
};

// @desc    Create a new goal
export const createGoal = async (req, res) => {
  try {
    const { title, targetAmount, isNecessity, timeFrame } = req.body;

    const goal = await PersonalGoal.create({
      userId: req.user._id,
      title,
      targetAmount,
      isNecessity,
      isImportant: isNecessity, // For now, we simplify: if it's a necessity, it's important.
      timeFrame,
    });

    res.status(201).json(goal);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error creating goal:", error);
  }
};

// @desc    Update a goal
export const updateGoal = async (req, res) => {
  try {
    const goal = await PersonalGoal.findById(req.params.id);

    if (!goal) return res.status(404).json({ message: "Goal not found" });

    // Ensure the user owns this goal
    if (goal.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Update fields
    goal.title = req.body.title || goal.title;
    goal.targetAmount = req.body.targetAmount || goal.targetAmount;
    goal.isNecessity =
      req.body.isNecessity !== undefined
        ? req.body.isNecessity
        : goal.isNecessity;
    goal.timeFrame = req.body.timeFrame || goal.timeFrame;

    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error updating goal:", error);
  }
};

// @desc    Delete a goal
export const deleteGoal = async (req, res) => {
  try {
    const goal = await PersonalGoal.findById(req.params.id);

    if (!goal) return res.status(404).json({ message: "Goal not found" });

    if (goal.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await goal.deleteOne();
    res.json({ message: "Goal removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error deleting goal:", error);
  }
};

// @desc    Add funds to a specific goal
export const fundGoal = async (req, res) => {
  try {
    const { amount } = req.body;
    const goal = await PersonalGoal.findById(req.params.id);

    if (!goal) return res.status(404).json({ message: "Goal not found" });
    if (goal.userId.toString() !== req.user._id.toString())
      return res.status(401).json({ message: "Not authorized" });

    // Calculate the current month and year
    const now = new Date();
    const currentMonth = now.getMonth() + 1; // 0-indexed, so +1
    const currentYear = now.getFullYear();

    // Update total saved
    goal.savedAmount += Number(amount);

    // Add to the monthly log
    goal.allocations.push({
      amount: Number(amount),
      month: currentMonth,
      year: currentYear,
    });

    if (goal.savedAmount >= goal.targetAmount) {
      goal.isPurchased = true;
    }

    const updatedGoal = await goal.save();
    res.json(updatedGoal);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get the calculated free money available for projects
export const getAvailableFreeMoney = async (req, res) => {
  try {
    const profile = await PersonalProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    // 1. Calculate this month's total free money
    const protection = profile.monthlyIncome * 0.2;
    const totalCharges = profile.fixedCharges.reduce(
      (sum, c) => sum + c.amount,
      0,
    );
    const totalFreeMoney = Math.max(
      0,
      profile.monthlyIncome - protection - totalCharges,
    );

    // 2. Get goals to see what has been allocated THIS month
    const now = new Date();
    const currentMonth = now.getMonth() + 1;
    const currentYear = now.getFullYear();

    const goals = await PersonalGoal.find({ userId: req.user._id });
    let totalAllocatedThisMonth = 0;
    goals.forEach((goal) => {
      goal.allocations.forEach((alloc) => {
        if (alloc.month === currentMonth && alloc.year === currentYear) {
          totalAllocatedThisMonth += alloc.amount;
        }
      });
    });

    // 3. Current available from this month's income
    const currentMonthAvailable = Math.max(
      0,
      totalFreeMoney - totalAllocatedThisMonth,
    );

    // 4. Total available = This month's available + Project Wallet Balance (leftovers)
    const totalAvailable = currentMonthAvailable + profile.projectWalletBalance;

    res.json({
      totalFreeMoney,
      totalAllocated: totalAllocatedThisMonth,
      available: totalAvailable,
      walletBalance: profile.projectWalletBalance, // Send the wallet balance too
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Transfer Project Wallet to Investment Goal
export const transferToInvestment = async (req, res) => {
  try {
    const { amount } = req.body;
    const profile = await PersonalProfile.findOne({ userId: req.user._id });

    if (!profile) return res.status(404).json({ message: "Profile not found" });
    if (amount > profile.projectWalletBalance) {
      return res
        .status(400)
        .json({ message: "Not enough funds in Project Wallet" });
    }

    // 1. Deduct from wallet
    profile.projectWalletBalance -= Number(amount);
    await profile.save();

    // 2. Find or create Investment Goal
    let investmentGoal = await PersonalGoal.findOne({
      userId: req.user._id,
      title: "Investment Fund",
    });
    if (!investmentGoal) {
      investmentGoal = await PersonalGoal.create({
        userId: req.user._id,
        title: "Investment Fund",
        targetAmount: 1000000,
        isNecessity: true,
        isImportant: true,
        timeFrame: "custom_long_term",
        customMonths: 120,
      });
    }

    // 3. Add to investment goal
    const now = new Date();
    investmentGoal.savedAmount += Number(amount);
    investmentGoal.allocations.push({
      amount: Number(amount),
      month: now.getMonth() + 1,
      year: now.getFullYear(),
    });
    await investmentGoal.save();

    res.json({ message: "Successfully transferred to Investment Fund!" });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
