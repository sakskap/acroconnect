
import React, { useState } from 'react';
import { Pose, Flow, Session } from '../types';

interface LogSessionModalProps {
  poses: Pose[];
  flows: Flow[];
  onClose: () => void;
  onSave: (session: Omit<Session, 'id'>) => void;
}

const LogSessionModal: React.FC<LogSessionModalProps> = ({ poses, flows, onClose, onSave }) => {
  const [date, setDate] = useState(new Date().toISOString().split('T')[0]);
  const [duration, setDuration] = useState('60');
  const [practicedPoses, setPracticedPoses] = useState<string[]>([]);
  const [practicedFlows, setPracticedFlows] = useState<string[]>([]);
  const [notes, setNotes] = useState('');

  const handlePoseToggle = (poseId: string) => {
    setPracticedPoses(prev =>
      prev.includes(poseId) ? prev.filter(id => id !== poseId) : [...prev, poseId]
    );
  };

  const handleFlowToggle = (flowId: string) => {
    setPracticedFlows(prev =>
      prev.includes(flowId) ? prev.filter(id => id !== flowId) : [...prev, flowId]
    );
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date || !duration) return;
    onSave({
      date: new Date(date).toISOString(),
      duration: parseInt(duration, 10),
      practicedPoses,
      practicedFlows,
      notes,
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex justify-center items-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl w-full max-w-lg max-h-[90vh] overflow-y-auto">
        <form onSubmit={handleSubmit}>
          <div className="p-6">
            <h2 className="text-2xl font-bold text-slate-900">Log a New Session</h2>
            <div className="mt-4 grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label htmlFor="date" className="block text-sm font-medium text-slate-700">Date</label>
                <input type="date" id="date" value={date} onChange={e => setDate(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" required />
              </div>
              <div>
                <label htmlFor="duration" className="block text-sm font-medium text-slate-700">Duration (minutes)</label>
                <input type="number" id="duration" value={duration} onChange={e => setDuration(e.target.value)} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" required min="1" />
              </div>
            </div>
            
            <div className="mt-4">
                <h3 className="text-lg font-medium text-slate-800 mb-2">Poses Practiced</h3>
                <div className="max-h-32 overflow-y-auto border rounded-md p-2 flex flex-wrap gap-2">
                    {poses.map(pose => (
                        <button type="button" key={pose.id} onClick={() => handlePoseToggle(pose.id)} className={`px-3 py-1 text-sm rounded-full transition-colors ${practicedPoses.includes(pose.id) ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}>
                            {pose.name}
                        </button>
                    ))}
                </div>
            </div>
            
            <div className="mt-4">
                <h3 className="text-lg font-medium text-slate-800 mb-2">Flows Practiced</h3>
                <div className="max-h-32 overflow-y-auto border rounded-md p-2 flex flex-wrap gap-2">
                    {flows.map(flow => (
                        <button type="button" key={flow.id} onClick={() => handleFlowToggle(flow.id)} className={`px-3 py-1 text-sm rounded-full transition-colors ${practicedFlows.includes(flow.id) ? 'bg-indigo-600 text-white' : 'bg-slate-200 text-slate-700 hover:bg-slate-300'}`}>
                            {flow.name}
                        </button>
                    ))}
                </div>
            </div>

            <div className="mt-4">
              <label htmlFor="notes" className="block text-sm font-medium text-slate-700">Notes</label>
              <textarea id="notes" value={notes} onChange={e => setNotes(e.target.value)} rows={3} className="mt-1 block w-full rounded-md border-slate-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500 sm:text-sm" placeholder="Any breakthroughs or things to work on?"></textarea>
            </div>
          </div>
          <div className="bg-slate-50 px-6 py-3 flex justify-end space-x-3">
            <button type="button" onClick={onClose} className="px-4 py-2 text-sm font-medium text-slate-700 bg-white border border-slate-300 rounded-md shadow-sm hover:bg-slate-50 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 text-sm font-medium text-white bg-indigo-600 border border-transparent rounded-md shadow-sm hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-indigo-500">
              Save Session
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default LogSessionModal;
