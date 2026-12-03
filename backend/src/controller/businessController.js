import BusinessTransaction from "../model/businessTransactionModel.js";

// 1. CREATE
export const createTransactions = async (req, res) => {
  try {
    const { type, amount, personName, riskLevel, description, dueDate } =
      req.body;

    // Bad Debt Provision Logic
    let provisionRate = 0;
    if (riskLevel === "medium") provisionRate = 0.1;
    if (riskLevel === "high") provisionRate = 0.25;
    if (riskLevel === "critical") provisionRate = 0.5;

    const expectedValue = amount - amount * provisionRate;

    const transaction = await BusinessTransaction.create({
      userId: req.user._id,
      type,
      amount,
      personName,
      riskLevel,
      description,
      expectedValue,
      dueDate,
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 2. GET ALL
export const getAllTransactions = async (req, res) => {
  try {
    // FILTER BY USER ID to ensure privacy
    const transactions = await BusinessTransaction.find({
      userId: req.user._id,
    }).sort({ createdAt: -1 }); // Newest first

    res.json(transactions);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// 3. GET ONE
export const getSpecificTransaction = async (req, res) => {
  try {
    const transaction = await BusinessTransaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    // Check ownership
    if (transaction.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    res.json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error fetching specific transaction:", error);
  }
};

// 4. UPDATE
export const updateTransaction = async (req, res) => {
  try {
    const transaction = await BusinessTransaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    // Update the fields (default to existing values if not provided in req.body)
    transaction.isPaid = req.body.isPaid ?? transaction.isPaid;
    transaction.amount = req.body.amount ?? transaction.amount;
    transaction.description = req.body.description ?? transaction.description;
    transaction.riskLevel = req.body.riskLevel ?? transaction.riskLevel;

    // If riskLevel changed, recalculate expectedValue
    if (req.body.riskLevel) {
      let provisionRate = 0;
      if (transaction.riskLevel === "medium") provisionRate = 0.1;
      if (transaction.riskLevel === "high") provisionRate = 0.25;
      if (transaction.riskLevel === "critical") provisionRate = 0.5;
      transaction.expectedValue =
        transaction.amount - transaction.amount * provisionRate;
    }

    const updatedTransaction = await transaction.save();
    res.json(updatedTransaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error updating transaction:", error);
  }
};

// 5. DELETE
export const deleteTransaction = async (req, res) => {
  try {
    const transaction = await BusinessTransaction.findById(req.params.id);

    if (!transaction) {
      return res.status(404).json({ message: "Transaction not found" });
    }

    if (transaction.userId.toString() !== req.user._id.toString()) {
      return res.status(401).json({ message: "Not authorized" });
    }

    await transaction.deleteOne();
    res.json({ message: "Transaction deleted successfully" });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error deleting transaction:", error);
  }
};

// 6. GET BUSINESS STATS (NEW - For the Dashboard)
export const getBusinessStats = async (req, res) => {
  try {
    const transactions = await BusinessTransaction.find({
      userId: req.user._id,
    });

    let totalReceivable = 0;
    let totalPayable = 0;
    let riskProvision = 0;

    transactions.forEach((t) => {
      if (t.type === "receivable" && !t.isPaid) {
        totalReceivable += t.amount;
        riskProvision += t.amount - t.expectedValue;
      }
      if (t.type === "payable" && !t.isPaid) {
        totalPayable += t.amount;
      }
    });

    const realisticIncome = totalReceivable - riskProvision;

    // Reliability Score (Percentage of money we expect to actually get)
    const reliabilityScore =
      totalReceivable > 0
        ? Math.round((realisticIncome / totalReceivable) * 100)
        : 100;

    res.json({
      transactions,
      stats: {
        totalReceivable,
        totalPayable,
        riskProvision,
        realisticIncome,
        reliabilityScore,
      },
    });
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error fetching business stats:", error);
  }
};
