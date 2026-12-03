import { useState, useMemo, useEffect } from "react";
import api from "../api/axios";
import toast from "react-hot-toast";

export const usePersonalFinance = () => {
  const [income, setIncome] = useState(0);
  const [fixedCharges, setFixedCharges] = useState([]);
  const [isLoading, setIsLoading] = useState(true);
  const [isSaving, setIsSaving] = useState(false);

  // 1. Fetch data when the hook mounts
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        const response = await api.get("/personal/profile");
        setIncome(response.data.monthlyIncome || 0);
        setFixedCharges(response.data.fixedCharges || []);
      } catch (error) {
        toast.error("Failed to load personal profile.");
        console.error(error);
      } finally {
        setIsLoading(false);
      }
    };

    fetchProfile();
  }, []);

  // 2. Save function
  const saveProfile = async () => {
    setIsSaving(true);
    try {
      await api.put("/personal/profile", {
        monthlyIncome: income,
        fixedCharges: fixedCharges,
      });
      toast.success("Profile saved successfully!");
    } catch (error) {
      toast.error("Failed to save profile.");
      console.error(error);
    } finally {
      setIsSaving(false);
    }
  };

  // 3. Derived calculations
  const calculations = useMemo(() => {
    const protectionAmount = income * 0.2;
    const emergencyFund = income * 0.1;
    const investment = income * 0.1;
    const totalCharges = fixedCharges.reduce(
      (sum, charge) => sum + Number(charge.amount || 0),
      0,
    );
    const freeMoney = income - protectionAmount - totalCharges;

    return {
      protectionAmount,
      emergencyFund,
      investment,
      totalCharges,
      freeMoney: freeMoney > 0 ? freeMoney : 0,
    };
  }, [income, fixedCharges]);

  // 4. Helpers
  const addCharge = (name, amount) => {
    if (!name || !amount) return;
    setFixedCharges([
      ...fixedCharges,
      { id: Date.now(), name, amount: Number(amount) },
    ]);
  };

  const removeCharge = (id) => {
    setFixedCharges(fixedCharges.filter((charge) => charge.id !== id));
  };

  return {
    income,
    setIncome,
    fixedCharges,
    addCharge,
    removeCharge,
    calculations,
    isLoading,
    isSaving,
    saveProfile,
  };
};
