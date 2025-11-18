
import React from 'react';
import { Pose } from '../types';
import PoseCard from './PoseCard';
import { PlusIcon } from './icons/PlusIcon';

interface PoseListProps {
  poses: Pose[];
  onSelect: (pose: Pose) => void;
  onAddPose: () => void;
}

const PoseList: React.FC<PoseListProps> = ({ poses, onSelect, onAddPose }) => {
  return (
    <div className="space-y-8">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900">Pose Library</h2>
          <p className="mt-1 text-lg text-slate-600">Explore foundational and advanced AcroYoga poses.</p>
        </div>
        <button
          onClick={onAddPose}
          className="flex items-center space-x-2 bg-indigo-600 text-white px-4 py-2 rounded-lg shadow-sm hover:bg-indigo-700 transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Add New Pose</span>
        </button>
      </div>
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {poses.map(pose => (
          <PoseCard 
            key={pose.id} 
            pose={pose} 
            onSelect={onSelect}
          />
        ))}
      </div>
    </div>
  );
};

export default PoseList;
