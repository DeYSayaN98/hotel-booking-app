import { Utensils, X } from 'lucide-react';
import { VegMark } from '../public/DiningSection';

export default function DishModal({ dish, categoryName, onClose }) {
  if (!dish) return null;
  return (
    <div className="fixed inset-0 z-50 bg-black/60 flex items-center justify-center p-4" onClick={onClose}>
      <div
        className="relative bg-[#FCFAF6] border border-[#E7E2D8] max-w-lg w-full shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          aria-label="Close"
          className="absolute top-3 right-3 p-1.5 bg-white/90 border border-[#E7E2D8] z-10"
        >
          <X className="w-4 h-4" />
        </button>
        {dish.image ? (
          <img src={dish.image} alt={dish.name} className="w-full h-64 object-cover" />
        ) : (
          <div className="h-40 bg-[#F5F1E8] flex items-center justify-center">
            <Utensils className="w-10 h-10 text-[#9A7B4F]/50" />
          </div>
        )}
        <div className="p-7">
          <p className="text-[10px] uppercase tracking-[0.25em] text-[#9A7B4F] mb-1.5 flex items-center gap-2">
            <VegMark isVeg={dish.isVeg} /> {categoryName}
            {dish.tag ? ` • ${dish.tag}` : ''}
          </p>
          <h3 className="font-serif text-2xl text-[#1C1917]">{dish.name}</h3>
          <p className="text-sm text-[#57534E] font-light leading-relaxed mt-3">{dish.description}</p>
          <div className="flex items-center justify-between mt-6">
            <span className="font-serif text-2xl text-[#9A7B4F]">
              ₹{Number(dish.price).toLocaleString('en-IN')}
            </span>
            <button
              onClick={onClose}
              className="px-5 py-2.5 bg-[#1C1917] text-white text-[10px] uppercase tracking-[0.2em]"
            >
              Close
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
