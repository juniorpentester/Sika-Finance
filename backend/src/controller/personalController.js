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
    if (goal.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Add the amount to the saved amount
    goal.savedAmount += Number(amount);

    // Optional: If saved amount >= target, mark as purchased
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
    // 1. Get the user's profile
    const profile = await PersonalProfile.findOne({ userId: req.user._id });
    if (!profile) return res.status(404).json({ message: "Profile not found" });

    // 2. Calculate Total Free Money (Income - 20% Protection - Fixed Charges)
    const protection = profile.monthlyIncome * 0.2;
    const totalCharges = profile.fixedCharges.reduce(
      (sum, c) => sum + c.amount,
      0,
    );
    const totalFreeMoney = Math.max(
      0,
      profile.monthlyIncome - protection - totalCharges,
    );

    // 3. Get all goals to see how much has already been allocated
    const goals = await PersonalGoal.find({ userId: req.user._id });
    const totalAllocated = goals.reduce(
      (sum, goal) => sum + (goal.savedAmount || 0),
      0,
    );

    // 4. Calculate available
    const available = Math.max(0, totalFreeMoney - totalAllocated);

    res.json({
      totalFreeMoney,
      totalAllocated,
      available,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
