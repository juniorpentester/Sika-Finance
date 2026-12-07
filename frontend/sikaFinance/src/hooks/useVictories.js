import { useState, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export const useVictories = () => {
  const [victories, setVictories] = useState([]);
  const [totalProtected, setTotalProtected] = useState(0);
  const [streak, setStreak] = useState(0);
  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);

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

  const addNewVictory = async (description, amount) => {
    setIsSubmitting(true);
    try {
      await api.post("/victories", { description, amount: Number(amount) });
      toast.success(`Amazing! You protected ${amount} GHS! 🎉`);
      await fetchVictories();
      return true;
    } catch (error) {
      toast.error("Failed to log victory.");
      return false;
    } finally {
      setIsSubmitting(false);
    }
  };

  const removeVictory = async (id) => {
    // 1. OPTIMISTIC UPDATE: Remove from UI immediately
    const previousVictories = [...victories];
    setVictories(victories.filter((v) => v._id !== id));

    try {
      // 2. Send delete request to backend
      await api.delete(`/victories/${id}`);
      toast.success("Victory removed.");

      // 3. Re-fetch to recalculate the streak and total protected accurately
      await fetchVictories();
    } catch (error) {
      // If the backend fails, revert the UI
      setVictories(previousVictories);
      toast.error("Failed to delete victory.");
    }
  };

  return {
    victories,
    totalProtected,
    streak,
    isLoading,
    isSubmitting,
    addNewVictory,
    removeVictory,
  };
};
