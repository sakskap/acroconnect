
import React from 'react';
import { Session, Pose, Flow } from '../types';

interface DashboardProps {
  sessions: Session[];
  poses: Pose[];
  flows: Flow[];
}

const StatCard: React.FC<{ title: string; value: string | number; }> = ({ title, value }) => (
    <div className="bg-white p-6 rounded-lg shadow-md">
        <h3 className="text-sm font-medium text-slate-500">{title}</h3>
        <p className="mt-1 text-3xl font-semibold text-slate-900">{value}</p>
    </div>
);

const Dashboard: React.FC<DashboardProps> = ({ sessions, poses, flows }) => {
  const totalSessions = sessions.length;
  const totalDuration = sessions.reduce((acc, s) => acc + s.duration, 0);
  const hoursPracticed = (totalDuration / 60).toFixed(1);

  const poseCounts = sessions.flatMap(s => s.practicedPoses).reduce((acc, poseId) => {
    acc[poseId] = (acc[poseId] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const favoritePoseId = Object.keys(poseCounts).sort((a, b) => poseCounts[b] - poseCounts[a])[0];
  const favoritePose = poses.find(p => p.id === favoritePoseId)?.name || 'N/A';
  
  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold tracking-tight text-slate-900">Dashboard</h2>
        <p className="mt-1 text-lg text-slate-600">Welcome back! Here's a summary of your AcroYoga journey.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard title="Total Sessions" value={totalSessions} />
        <StatCard title="Hours Practiced" value={hoursPracticed} />
        <StatCard title="Favorite Pose" value={favoritePose} />
      </div>

      <div>
        <h3 className="text-2xl font-semibold text-slate-900 mb-4">Recent Activity</h3>
        <div className="bg-white rounded-lg shadow-md overflow-hidden">
          <ul className="divide-y divide-slate-200">
            {sessions.slice(0, 5).map(session => {
              const practicedPoseNames = session.practicedPoses.map(id => poses.find(p => p.id === id)?.name).filter(Boolean).join(', ');
              const practicedFlowNames = session.practicedFlows.map(id => flows.find(f => f.id === id)?.name).filter(Boolean).join(', ');
              
              return (
                <li key={session.id} className="p-4 sm:p-6 hover:bg-slate-50 transition-colors">
                  <div className="flex items-center justify-between">
                    <p className="text-sm font-medium text-indigo-600">{new Date(session.date).toLocaleDateString(undefined, { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}</p>
                    <p className="text-sm text-slate-500">{session.duration} mins</p>
                  </div>
                  <div className="mt-2 text-sm text-slate-600">
                    {practicedPoseNames && <p><span className="font-semibold">Poses:</span> {practicedPoseNames}</p>}
                    {practicedFlowNames && <p><span className="font-semibold">Flows:</span> {practicedFlowNames}</p>}
                    {session.notes && <p className="mt-2 italic text-slate-500">"{session.notes}"</p>}
                  </div>
                </li>
              );
            })}
          </ul>
        </div>
      </div>
    </div>
  );
};

export default Dashboard;
