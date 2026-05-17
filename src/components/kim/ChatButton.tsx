import { MessageCircle } from "lucide-react";

export const ChatButton = () => (
  <button
    type="button"
    className="fixed bottom-6 right-6 z-50 inline-flex items-center gap-2 rounded-full bg-brand-blue pl-4 pr-5 py-3 text-sm font-semibold text-white shadow-lg shadow-navy/30 hover:bg-brand-blue-dark transition-all hover:-translate-y-0.5"
  >
    <MessageCircle className="h-5 w-5" />
    Chat with us
  </button>
);