import React, { useState } from 'react';
import { PageState, User } from '../types';
import { Bell, ChevronDown, Menu, X, Droplets } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: PageState;
  onNavigate: (page: PageState) => void;
  user: User;
  onLogout: () => void;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, onNavigate, user, onLogout }) => {
  const [isProfileMenuOpen, setIsProfileMenuOpen] = useState(false);
  const [isNotifMenuOpen, setIsNotifMenuOpen] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const navItems: { label: string; page: PageState }[] = [
    { label: 'Overview', page: 'DASHBOARD' },
    { label: 'Courses', page: 'COURSES' },
    { label: 'Sessions', page: 'SESSIONS' },
    { label: 'Profile', page: 'PROFILE' },
  ];

  return (
    <div className="flex flex-col min-h-screen bg-brand-bg">
      {/* Top Dark Bar (Scrolls away) */}
      <div className="bg-[#111827] text-white py-3 px-4 md:px-8">
        <div className="max-w-7xl mx-auto flex justify-between items-center">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onNavigate('DASHBOARD')}>
             {/* Logo Placeholder */}
             <div className="w-10 h-10 bg-white rounded-full flex items-center justify-center text-brand-blue">
                <Droplets size={24} fill="currentColor" />
             </div>
             <div>
                <h1 className="font-bold text-lg leading-tight">Multiplying Disciplers</h1>
                <p className="text-xs text-gray-400 hidden sm:block">Equipping You To Become A Multiplying Discipler</p>
             </div>
          </div>

          <div className="flex items-center gap-4">
            {/* Mobile Menu Toggle */}
            <button className="md:hidden" onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}>
              {isMobileMenuOpen ? <X /> : <Menu />}
            </button>

            {/* Desktop Right Actions */}
            <div className="hidden md:flex items-center gap-4">
               {/* User Initials Circle */}
               <div className="w-8 h-8 rounded-full bg-gray-200 text-gray-800 flex items-center justify-center text-xs font-bold">
                  {user.name.split(' ').map(n => n[0]).join('').substring(0, 2).toUpperCase()}
               </div>

               {/* Notifications */}
               <div className="relative">
                 <button 
                    onClick={() => { setIsNotifMenuOpen(!isNotifMenuOpen); setIsProfileMenuOpen(false); }}
                    className="relative p-1 hover:bg-white/10 rounded-full transition-colors"
                 >
                   <Bell size={20} />
                   <span className="absolute top-0 right-0 w-2.5 h-2.5 bg-brand-red rounded-full border-2 border-[#111827]"></span>
                 </button>
                 
                 {isNotifMenuOpen && (
                    <div className="absolute right-0 mt-3 w-64 bg-white text-gray-800 rounded shadow-xl py-2 z-50 border border-gray-100">
                      <div className="px-4 py-2 border-b border-gray-100 font-semibold text-sm">Notifications</div>
                      <div className="text-sm">
                        <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50">
                           <span className="text-brand-red mr-1">•</span> You have assigned to new course
                        </div>
                        <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer border-b border-gray-50 text-gray-500">
                           <span className="text-gray-300 mr-1">•</span> Example Notification Detail
                        </div>
                         <div className="px-4 py-3 hover:bg-gray-50 cursor-pointer text-gray-500">
                           <span className="text-gray-300 mr-1">•</span> Class starts in 1 hour
                        </div>
                      </div>
                    </div>
                 )}
               </div>

               {/* Settings Button (Main CTA) */}
               <button 
                  onClick={() => onNavigate('SETTINGS')}
                  className="bg-brand-red hover:bg-red-600 text-white text-sm font-medium px-4 py-2 rounded shadow transition-colors"
               >
                  Settings
               </button>
               
               {/* Profile Dropdown Trigger (Hidden in provided design but common, used for logout) */}
                <div className="relative">
                   <button 
                      onClick={() => { setIsProfileMenuOpen(!isProfileMenuOpen); setIsNotifMenuOpen(false); }}
                      className={`p-1 rounded-full transition-all ${isProfileMenuOpen ? 'ring-2 ring-brand-red' : ''}`}
                   >
                      <ChevronDown size={16} className="text-gray-400 hover:text-white" />
                   </button>
                   {isProfileMenuOpen && (
                    <div className="absolute right-0 mt-3 w-48 bg-white text-gray-800 rounded shadow-xl py-1 z-50 border border-gray-100 overflow-hidden">
                        <button onClick={() => onNavigate('SETTINGS')} className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Settings</button>
                        <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Help</button>
                        <button className="block w-full text-left px-4 py-2 text-sm hover:bg-gray-50">Contact</button>
                        <div className="h-px bg-gray-100 my-1"></div>
                        <button onClick={onLogout} className="block w-full text-left px-4 py-2 text-sm bg-brand-red text-white hover:bg-red-600">Logout</button>
                    </div>
                   )}
                </div>
            </div>
          </div>
        </div>
      </div>

      {/* Sticky Red Navbar */}
      <div className="bg-brand-red text-white sticky top-0 z-40 shadow-md">
        <div className="max-w-7xl mx-auto px-4 md:px-8">
           <div className="flex items-center h-12 overflow-x-auto no-scrollbar">
              {navItems.map((item) => (
                <button
                  key={item.page}
                  onClick={() => onNavigate(item.page)}
                  className={`px-4 h-full flex items-center text-sm font-medium border-b-4 transition-colors whitespace-nowrap ${
                    currentPage === item.page || (currentPage === 'COURSE_DETAIL' && item.page === 'COURSES') || (currentPage === 'COURSE_PLAYER' && item.page === 'COURSES')
                      ? 'border-white text-white' 
                      : 'border-transparent text-red-100 hover:text-white hover:border-red-300'
                  }`}
                >
                  {item.label}
                </button>
              ))}
           </div>
        </div>
      </div>

       {/* Mobile Menu Overlay */}
       {isMobileMenuOpen && (
        <div className="md:hidden bg-slate-900 text-white p-4 border-t border-slate-800">
           <div className="flex flex-col space-y-2">
              <button onClick={() => { onNavigate('SETTINGS'); setIsMobileMenuOpen(false); }} className="text-left py-2 px-2 hover:bg-white/10 rounded">Settings</button>
              <button onClick={() => { onLogout(); setIsMobileMenuOpen(false); }} className="text-left py-2 px-2 text-red-400 hover:bg-white/10 rounded">Logout</button>
           </div>
        </div>
      )}

      {/* Main Content */}
      <main className="flex-1 w-full max-w-7xl mx-auto px-4 md:px-8 py-8">
        {children}
      </main>

      {/* Footer */}
      <footer className="bg-transparent py-8 text-center text-gray-400 text-xs">
         <p>© 2025 Multiplying Disciplers — Built with Moodle. © 2025 Emanuel Prinz. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default Layout;