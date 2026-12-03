import { useState, useEffect } from "react";
import { X, Scale, Copy, Send, CheckCircle2 } from "lucide-react";
import toast from "react-hot-toast";

const LegalNoticeModal = ({ isOpen, onClose, transaction }) => {
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    setCopied(false);
  }, [isOpen]);

  if (!isOpen || !transaction) return null;

  // Generate the formal legal text
  const noticeText = `FORMAL NOTICE OF UNPAID DEBT

Date: ${new Date().toLocaleDateString()}

To: ${transaction.personName}
Regarding: ${transaction.description || "Outstanding Balance"}
Amount Due: ${transaction.amount.toLocaleString()} GHS

Dear ${transaction.personName},

Despite previous reminders, the balance of ${transaction.amount.toLocaleString()} GHS remains unpaid. 

As per our terms of service, if this payment is not received within 7 days of this notice, we will have no choice but to consider taking further legal action to recover the debt.

We value our business relationship and hope to resolve this matter amicably.

Sincerely,
The Management`;

  const handleCopy = () => {
    navigator.clipboard.writeText(noticeText);
    setCopied(true);
    toast.success("Notice copied to clipboard!");
  };

  const handleWhatsApp = () => {
    window.open(
      `https://wa.me/?text=${encodeURIComponent(noticeText)}`,
      "_blank",
    );
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
      <div className="bg-white rounded-3xl p-8 max-w-lg w-full shadow-2xl relative">
        <button
          onClick={onClose}
          className="absolute top-6 right-6 text-base-content/40 hover:text-base-content"
        >
          <X size={24} />
        </button>

        <div className="w-12 h-12 bg-error/10 rounded-xl flex items-center justify-center text-error mb-6">
          <Scale size={24} />
        </div>

        <h2 className="text-2xl font-bold text-base-content mb-2">
          Legal Notice
        </h2>
        <p className="text-base-content/60 mb-6 text-sm">
          This is a formal warning for <strong>{transaction.personName}</strong>
          . Use this if the debt is severely overdue.
        </p>

        {/* The Text Preview */}
        <div className="bg-base-200 p-4 rounded-xl text-xs text-base-content/80 font-mono h-64 overflow-y-auto mb-6 whitespace-pre-wrap">
          {noticeText}
        </div>

        <div className="flex gap-3">
          <button
            onClick={handleCopy}
            className="btn btn-outline flex-1 rounded-xl"
          >
            {copied ? (
              <CheckCircle2 size={18} className="text-success" />
            ) : (
              <Copy size={18} />
            )}
            {copied ? "Copied" : "Copy Text"}
          </button>
          <button
            onClick={handleWhatsApp}
            className="btn btn-primary flex-1 rounded-xl"
          >
            <Send size={18} /> Send via WhatsApp
          </button>
        </div>
      </div>
    </div>
  );
};

export default LegalNoticeModal;
