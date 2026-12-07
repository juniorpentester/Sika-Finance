import { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export const useGoals = () => {
  const [goals, setGoals] = useState([]);
  const [balanceData, setBalanceData] = useState({
    totalFreeMoney: 0,
    totalAllocated: 0,
    available: 0,
  });
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const fetchData = async () => {
    try {
      // Fetch goals and balance at the same time
      const [goalsRes, balanceRes] = await Promise.all([
        api.get("/personal/goals"),
        api.get("/personal/free-money"),
      ]);
      setGoals(goalsRes.data);
      setBalanceData(balanceRes.data);
    } catch (error) {
      toast.error("Failed to load projects or balance.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const addGoal = async (goalData) => {
    setIsSubmitting(true);
    try {
      await api.post("/personal/goals", goalData);
      toast.success("New project created!");
      await fetchData();
      return true;
    } catch (error) {
      toast.error("Failed to create project.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const editGoal = async (id, updatedData) => {
    setIsSubmitting(true);
    try {
      await api.put(`/personal/goals/${id}`, updatedData);
      toast.success("Project updated!");
      await fetchData();
      return true;
    } catch (error) {
      toast.error("Failed to update project.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeGoal = async (id) => {
    try {
      await api.delete(`/personal/goals/${id}`);
      toast.success("Project deleted.");
      await fetchData();
    } catch (error) {
      toast.error("Failed to delete project.");
    }
  };

  const fundGoal = async (id, amount) => {
    // UI Block: Prevent allocating more than available
    if (Number(amount) > balanceData.available) {
      toast.error(
        `You only have ${balanceData.available} GHS available to allocate.`,
      );
      return false;
    }

    setIsSubmitting(true);
    try {
      await api.put(`/personal/goals/${id}/fund`, { amount: Number(amount) });
      toast.success("Funds allocated successfully!");
      await fetchData();
      return true;
    } catch (error) {
      toast.error("Failed to add funds.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const transferToInvestment = async (amount) => {
    setIsSubmitting(true);
    try {
      await api.post("/personal/transfer-investment", { amount });
      toast.success(`Transferred ${amount} GHS to your Investment Fund!`);
      await fetchData();
      return true;
    } catch (error) {
      toast.error(error.response?.data?.message || "Transfer failed.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };
  
  return {
    goals,
    balanceData,
    isLoading,
    isSubmitting,
    addGoal,
    editGoal,
    removeGoal,
    fundGoal,
    transferToInvestment,
  };
};
