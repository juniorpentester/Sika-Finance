import PersonalProfile from "../model/personalProfileModel.js";
import PersonalGoal from "../model/personalGoalModel.js";

export const getPersonalCoachAdvice = async (req, res) => {
  try {
    const profile = await PersonalProfile.findOne({ userId: req.user._id });
    const goals = await PersonalGoal.find({ userId: req.user._id });

    if (!profile) {
      return res.json({
        message:
          "Welcome to Sika! Start by setting up your income and charges so I can coach you.",
      });
    }

    const income = profile.monthlyIncome;
    const totalCharges = profile.fixedCharges.reduce(
      (sum, c) => sum + c.amount,
      0,
    );
    const freeMoney = income - income * 0.2 - totalCharges;
    const totalGoalAllocations = goals.reduce(
      (sum, g) => sum + (g.savedAmount || 0),
      0,
    );

    // --- THE COACHING RULES ---
    let advice = "";
    let type = "info"; // 'info', 'warning', 'success'

    if (income === 0) {
      advice =
        "You haven't set your income yet. Go to the Overview page to see your true Free Money.";
      type = "warning";
    } else if (freeMoney < 0) {
      advice =
        "Warning: Your fixed charges are higher than your income. You need to reduce your expenses or find additional income.";
      type = "warning";
    } else if (freeMoney === 0) {
      advice =
        "You are breaking even. You have no free money to allocate to projects right now. Try to reduce your fixed charges.";
      type = "info";
    } else if (goals.length === 0) {
      advice =
        "You have Free Money available! But no goals. Create a project (like a new laptop or an investment) so your money has a purpose.";
      type = "success";
    } else if (totalGoalAllocations === 0) {
      advice =
        "You created goals, but haven't allocated any funds yet. Use your Free Money to start funding your dreams!";
      type = "info";
    } else {
      // If everything is perfect
      advice = `You are on the right track. You have ${freeMoney.toLocaleString()} GHS in Free Money. Keep allocating to your goals to reach them faster!`;
      type = "success";
    }

    res.json({ advice, type });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("error in getPersonalCoachAdvice controller:", error);
  }
};
