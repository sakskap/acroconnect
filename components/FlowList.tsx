
import React from 'react';
import { Flow } from '../types';
import FlowCard from './FlowCard';
import { PlusIcon } from './icons/PlusIcon';

interface FlowListProps {
  flows: Flow[];
  onSelect: (flow: Flow) => void;
  onAddFlow: () => void;
}

const FlowList: React.FC<FlowListProps> = ({ flows, onSelect, onAddFlow }) => {
  return (
    <div className="space-y-8">
       <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Flow Library</h2>
          <p className="mt-1 text-lg text-slate-600">Discover dynamic sequences and washing machines.</p>
        </div>
        <button
          onClick={onAddFlow}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add New Flow</span>
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {flows.map(flow => (
          <FlowCard 
            key={flow.id} 
            flow={flow} 
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default FlowList;
