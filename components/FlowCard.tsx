
import React from 'react';
import { Flow, Difficulty } from '../types';
import { UserIcon } from './icons/UserIcon';

interface FlowCardProps {
  flow: Flow;
  onSelect: (flow: Flow) => void;
}

const difficultyColors: Record<Difficulty, string> = {
  [Difficulty.Beginner]: 'bg-green-100 text-green-800',
  [Difficulty.Intermediate]: 'bg-blue-100 text-blue-800',
  [Difficulty.Advanced]: 'bg-purple-100 text-purple-800',
  [Difficulty.Master]: 'bg-yellow-100 text-yellow-800',
};

const FlowCard: React.FC<FlowCardProps> = ({ flow, onSelect }) => {

  return (
    <div 
      className="bg-white rounded-xl shadow-lg overflow-hidden transform hover:-translate-y-1 transition-all duration-300 cursor-pointer group flex flex-col"
      onClick={() => onSelect(flow)}
    >
      <div className="relative">
        <img className="w-full h-48 object-cover" src={flow.imageUrl} alt={flow.name} />
        <div className="absolute inset-0 bg-gradient-to-t from-black/60 via-transparent to-transparent opacity-100"></div>
      </div>
      <div className="p-4 flex flex-col flex-grow">
        <div className="flex justify-between items-start">
            <h3 className="text-xl font-bold text-slate-900">{flow.name}</h3>
            <span className={`px-2 py-1 text-xs font-semibold rounded-full ${difficultyColors[flow.difficulty]}`}>
                {flow.difficulty}
            </span>
        </div>
        <div className="flex items-center space-x-1 text-xs text-slate-500 mt-1">
            <UserIcon className="h-3 w-3"/>
            <span>{flow.createdBy}</span>
        </div>
        <p className="text-sm text-slate-500 mt-2 flex-grow">{flow.sequence.join(' → ')}</p>
      </div>
    </div>
  );
};

export default FlowCard;
