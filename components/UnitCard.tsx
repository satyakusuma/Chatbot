import React from 'react';
import { CompetencyUnit } from '../types';

interface UnitCardProps {
  unit: CompetencyUnit;
  onClick: (query: string) => void;
}

const UnitCard: React.FC<UnitCardProps> = ({ unit, onClick }) => {
  return (
    <div 
      onClick={() => onClick(`Jelaskan detail tentang unit kompetensi ${unit.code}: ${unit.title}`)}
      className="group relative bg-slate-800/50 hover:bg-slate-800 border border-slate-700 hover:border-cyan-500/50 rounded-xl p-4 transition-all duration-200 cursor-pointer overflow-hidden"
    >
      <div className="absolute top-0 right-0 w-20 h-20 bg-cyan-500/5 rounded-bl-full -mr-10 -mt-10 transition-transform group-hover:scale-150 duration-500"></div>
      
      <div className="relative z-10">
        <div className="flex justify-between items-start mb-2">
          <span className="inline-block px-2 py-0.5 rounded text-[10px] font-bold uppercase tracking-wider bg-slate-700 text-cyan-400 border border-slate-600 group-hover:border-cyan-500/30">
            {unit.code}
          </span>
        </div>
        <h3 className="text-sm font-semibold text-slate-200 mb-1 group-hover:text-cyan-300 transition-colors">
          {unit.title}
        </h3>
        <p className="text-xs text-slate-400 line-clamp-2">
          {unit.description}
        </p>
      </div>
    </div>
  );
};

export default UnitCard;
