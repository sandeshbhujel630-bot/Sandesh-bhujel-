
import React from 'react';
import { ShopItem } from '../types';

interface PackageCardProps {
  pkg: ShopItem;
  isSelected: boolean;
  onSelect: (pkg: ShopItem) => void;
}

const PackageCard: React.FC<PackageCardProps> = ({ pkg, isSelected, onSelect }) => {
  const isDiamond = pkg.type === 'diamonds';

  return (
    <button
      onClick={() => onSelect(pkg)}
      className={`relative flex flex-col items-center justify-center p-4 rounded-2xl transition-all duration-300 border-2 ${
        isSelected 
          ? 'bg-orange-500/20 border-orange-500 shadow-[0_0_20px_rgba(249,115,22,0.3)]' 
          : 'bg-slate-800/50 border-slate-700 hover:border-slate-500'
      }`}
    >
      {pkg.isPopular && (
        <span className="absolute -top-3 left-1/2 -translate-x-1/2 bg-yellow-400 text-slate-900 text-[8px] font-extrabold px-2 py-0.5 rounded-full uppercase tracking-wider">
          Best Seller
        </span>
      )}
      
      <div className="mb-2">
        {isDiamond ? (
          <svg className={`w-8 h-8 ${isSelected ? 'text-orange-400' : 'text-slate-400'}`} viewBox="0 0 24 24" fill="currentColor">
            <path d="M12 2L3 9l9 13 9-13-9-7z" />
          </svg>
        ) : (
          <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-black italic text-xs ${isSelected ? 'bg-orange-500 text-white' : 'bg-slate-700 text-slate-500'}`}>
            {pkg.type === 'weekly' ? 'WKLY' : 'MNLY'}
          </div>
        )}
      </div>

      <div className="text-center">
        <div className="text-lg font-black flex items-baseline justify-center gap-1 italic">
          {isDiamond ? pkg.amount : pkg.type === 'weekly' ? 'Weekly' : 'Monthly'}
          {isDiamond && <span className="text-[10px] text-orange-400">💎</span>}
        </div>
        {isDiamond && pkg.bonus && (
          <div className="text-[9px] text-green-400 font-black uppercase">
            +{pkg.bonus} Extra
          </div>
        )}
      </div>

      <div className={`mt-3 w-full py-1.5 rounded-xl text-[10px] font-black uppercase tracking-widest ${
        isSelected ? 'bg-orange-500 text-white' : 'bg-slate-950 text-slate-500'
      }`}>
        {pkg.price} PTS
      </div>
    </button>
  );
};

export default PackageCard;
