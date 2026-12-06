import { useState } from "react";
import { MessageCircle, X, Bot, Sparkles } from "lucide-react";
import api from "../../api/axios";
import toast from "react-hot-toast";

const CoachWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [advice, setAdvice] = useState(null);
  const [isLoading, setIsLoading] = useState(false);

  const fetchAdvice = async () => {
    setIsLoading(true);
    try {
      const response = await api.get("/personal/coach");
      setAdvice(response.data);
    } catch (error) {
      toast.error("The coach is currently unavailable.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleOpen = () => {
    setIsOpen(true);
    if (!advice) fetchAdvice(); // Fetch only if we don't have advice yet
  };

  return (
    <>
      {/* Floating Action Button */}
      <button
        onClick={handleOpen}
        className="fixed bottom-6 right-6 w-14 h-14 bg-primary text-white rounded-full shadow-2xl flex items-center justify-center hover:scale-110 transition-transform z-50"
      >
        <MessageCircle size={24} />
      </button>

      {/* The Chat Modal */}
      {isOpen && (
        <div className="fixed bottom-24 right-6 w-80 md:w-96 bg-white rounded-3xl shadow-2xl border border-base-300 z-50 overflow-hidden animate-in slide-in-from-bottom-4 duration-300">
          {/* Header */}
          <div className="bg-primary p-4 flex justify-between items-center text-white">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-white/20 rounded-full flex items-center justify-center">
                <Bot size={18} />
              </div>
              <div>
                <h3 className="font-bold text-sm">Sika Coach</h3>
                <p className="text-xs text-white/70">Always here to help</p>
              </div>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-white/70 hover:text-white"
            >
              <X size={20} />
            </button>
          </div>

          {/* Body */}
          <div className="p-6 bg-base-200/50 min-h-50">
            {isLoading ? (
              <div className="flex justify-center py-10">
                <span className="loading loading-spinner text-primary"></span>
              </div>
            ) : advice ? (
              <div
                className={`p-4 rounded-2xl ${
                  advice.type === "warning"
                    ? "bg-warning/10 text-warning border border-warning/20"
                    : advice.type === "success"
                      ? "bg-success/10 text-success border border-success/20"
                      : "bg-primary/5 text-base-content border border-primary/20"
                }`}
              >
                <div className="flex items-center gap-2 mb-2 font-bold text-sm">
                  <Sparkles size={16} />
                  {advice.type === "warning"
                    ? "Attention Needed"
                    : advice.type === "success"
                      ? "Great Job!"
                      : "Coach Tip"}
                </div>
                <p className="text-sm leading-relaxed">{advice.advice}</p>
              </div>
            ) : (
              <p className="text-sm text-base-content/50 text-center">
                Click to load your coaching advice.
              </p>
            )}
          </div>
        </div>
      )}
    </>
  );
};

export default CoachWidget;
