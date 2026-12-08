import { CheckCircle2, X } from 'lucide-react';

export default function Toast({ toastMessage, setToastMessage }) {
  if (!toastMessage) return null;

  return (
    <div className="fixed bottom-6 right-6 z-50 max-w-md bg-[#1C1917] text-[#FCFAF6] border border-[#9A7B4F]/50 px-5 py-4 shadow-2xl flex items-start gap-3">
      <CheckCircle2 className="w-5 h-5 text-[#9A7B4F] shrink-0 mt-0.5" />
      <div className="text-xs leading-relaxed">{toastMessage}</div>
      <button onClick={() => setToastMessage(null)} className="text-stone-400 hover:text-white">
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
