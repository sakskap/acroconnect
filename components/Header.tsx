
import React from 'react';
import { DashboardIcon } from './icons/DashboardIcon';
import { FlowIcon } from './icons/FlowIcon';
import { YogaIcon } from './icons/YogaIcon';

type View = 'dashboard' | 'poses' | 'flows';

interface HeaderProps {
  currentView: View;
  setCurrentView: (view: View) => void;
}

const NavItem: React.FC<{
  label: string;
  icon: React.ReactNode;
  isActive: boolean;
  onClick: () => void;
}> = ({ label, icon, isActive, onClick }) => (
  <button
    onClick={onClick}
    className={`flex items-center space-x-2 px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
      isActive
        ? 'bg-indigo-100 text-indigo-700'
        : 'text-slate-500 hover:bg-slate-100 hover:text-slate-900'
    }`}
  >
    {icon}
    <span className="hidden sm:inline">{label}</span>
  </button>
);

const Header: React.FC<HeaderProps> = ({ currentView, setCurrentView }) => {
  return (
    <header className="bg-white/80 backdrop-blur-sm sticky top-0 z-10 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0">
              <h1 className="text-2xl font-bold text-indigo-600">AcroConnect</h1>
            </div>
          </div>
          <nav className="flex items-center space-x-2 sm:space-x-4">
            <NavItem
              label="Dashboard"
              icon={<DashboardIcon className="h-5 w-5" />}
              isActive={currentView === 'dashboard'}
              onClick={() => setCurrentView('dashboard')}
            />
            <NavItem
              label="Poses"
              icon={<YogaIcon className="h-5 w-5" />}
              isActive={currentView === 'poses'}
              onClick={() => setCurrentView('poses')}
            />
            <NavItem
              label="Flows"
              icon={<FlowIcon className="h-5 w-5" />}
              isActive={currentView === 'flows'}
              onClick={() => setCurrentView('flows')}
            />
          </nav>
        </div>
      </div>
    </header>
  );
};

export default Header;
