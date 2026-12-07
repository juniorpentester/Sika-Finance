import Victory from "../model/Victory.js";

// @desc    Add a new victory
export const addVictory = async (req, res) => {
  try {
    const { description, amount } = req.body;

    const victory = await Victory.create({
      userId: req.user._id,
      description,
      amount,
    });

    res.status(201).json(victory);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all victories for a user + stats
export const getVictories = async (req, res) => {
  try {
    // Fetch all victories, sorted by newest first
    const victories = await Victory.find({ userId: req.user._id }).sort({
      createdAt: -1,
    });

    // Calculate total amount protected
    const totalProtected = victories.reduce((sum, v) => sum + v.amount, 0);

    // Calculate the streak (consecutive days with at least one victory)
    let streak = 0;
    if (victories.length > 0) {
      // Get unique days (in local date format) from the victories
      const uniqueDays = [
        ...new Set(victories.map((v) => new Date(v.createdAt).toDateString())),
      ];

      const today = new Date().toDateString();
      const yesterday = new Date(Date.now() - 86400000).toDateString();

      // If they have a victory today or yesterday, the streak is alive
      if (uniqueDays[0] === today || uniqueDays[0] === yesterday) {
        streak = 1;
        // Loop through consecutive days
        for (let i = 0; i < uniqueDays.length - 1; i++) {
          const currentDay = new Date(uniqueDays[i]);
          const nextDay = new Date(uniqueDays[i + 1]);
          const diffInDays = (currentDay - nextDay) / (1000 * 60 * 60 * 24);

          if (diffInDays === 1) {
            streak++;
          } else {
            break; // Streak broken
          }
        }
      }
    }

    res.json({
      victories,
      totalProtected,
      streak,
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Delete a victory
export const deleteVictory = async (req, res) => {
  try {
    const victory = await Victory.findById(req.params.id);

    if (!victory) {
      return res.status(404).json({ message: "Victory not found" });
    }

    // Security check: Ensure the user owns this victory
    if (victory.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await victory.deleteOne();
    res.json({ message: "Victory removed" });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error deleting victory:", error);
  }
};
