import { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export const useVictories = () => {
  const [victories, setVictories] = useState([]);
  const [totalProtected, setTotalProtected] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

  // Fetch stats and history on mount
  const fetchVictories = async () => {
    try {
      const response = await api.get("/victories");
      setVictories(response.data.victories);
      setTotalProtected(response.data.totalProtected);
      setStreak(response.data.streak);
    } catch (error) {
      toast.error("Failed to load victories.");
    } finally {
      setIsLoading(false);
    }
  };

  useEffect(() => {
    fetchVictories();
  }, []);

  // Add a new victory
  const addNewVictory = async (description, amount) => {
    setIsSubmitting(true);
    try {
      await api.post("/victories", { description, amount: Number(amount) });
      toast.success(`Amazing! You protected ${amount} GHS! 🎉`);
      await fetchVictories(); // Refresh the data to update the streak and totals
      return true;
    } catch (error) {
      toast.error("Failed to log victory.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  return {
    victories,
    totalProtected,
    streak,
    isLoading,
    isSubmitting,
    addNewVictory,
  };
};
