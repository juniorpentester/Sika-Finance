import { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export const useBusiness = () => {
  const [transactions, setTransactions] = useState([]);
  const [stats, setStats] = useState({
    totalReceivable: 0,
    totalPayable: 0,
    riskProvision: 0,
    realisticIncome: 0,
    reliabilityScore: 100,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchBusinessData = async () => {
    try {
      // Points to: GET /api/business/stats
      const response = await api.get("/business/stats");
      setTransactions(response.data.transactions);
      setStats(response.data.stats);
    } catch (error) {
      toast.error("Failed to load business data.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchBusinessData();
  }, []);

  const addTransaction = async (data) => {
    setIsSubmitting(true);
    try {
      // Points to: POST /api/business
      await api.post("/business", data);
      toast.success("Transaction added successfully!");
      await fetchBusinessData();
      return true;
    } catch (error) {
      toast.error("Failed to add transaction.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const markPaid = async (id) => {
    try {
      // Points to: PUT /api/business/:id
      await api.put(`/business/${id}`, { isPaid: true });
      toast.success("Marked as paid!");
      await fetchBusinessData();
    } catch (error) {
      toast.error("Failed to update transaction.");
    }
  };

  return {
    transactions,
    stats,
    isLoading,
    isSubmitting,
    addTransaction,
    markPaid,
  };
};
