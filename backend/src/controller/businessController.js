import BusinessTransaction from "../model/businessTransactionModel.js";

// 1. CREATE
export const createTransactions = async (req, res) => {
  try {
    const { type, amount, personName, riskLevel, description, dueDate } =
      req.body;

    // 2. FORCE LOWERCASE (This fixes the bug)
    const normalizedRisk = riskLevel ? riskLevel.toLowerCase() : "low";

    // Bad Debt Provision Logic
    let provisionRate = 0;
    if (riskLevel === "medium") provisionRate = 0.1;
    if (riskLevel === "high") provisionRate = 0.25;
    if (riskLevel === "critical") provisionRate = 0.5;

    const numericAmount = Number(amount);
    const expectedValue = numericAmount - numericAmount * provisionRate;

    const transaction = await BusinessTransaction.create({
      userId: req.user._id,
      type,
      amount: numericAmount,
      personName,
      riskLevel: normalizedRisk,
      description,
      expectedValue,
      dueDate: dueDate || new Date(),
    });

    res.status(201).json(transaction);
  } catch (error) {
    res.status(500).json({ message: error.message });
    console.error("Error creating transaction:", error);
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
    console.error("Error fetching transactions:", error);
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

    // Mise à jour des champs (avec sécurité pour dueDate)
    transaction.isPaid = req.body.isPaid ?? transaction.isPaid;
    transaction.amount = req.body.amount ?? transaction.amount;
    transaction.description = req.body.description ?? transaction.description;
    transaction.riskLevel = req.body.riskLevel ?? transaction.riskLevel;

    // LA LIGNE IMPORTANTE : On met à jour la date si elle est fournie
    if (req.body.dueDate) {
      transaction.dueDate = req.body.dueDate;
    }

    // Si le riskLevel a changé, on recalcule le expectedValue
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
    console.log("Error updating transaction:", error);
    res.status(500).json({ message: error.message });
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
