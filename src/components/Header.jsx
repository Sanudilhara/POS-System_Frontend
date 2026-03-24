import React, { useState, useEffect } from 'react';
import { Menu } from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useNavigate } from 'react-router-dom';

export const Header = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const [time, setTime] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const formattedDate = time.toLocaleDateString('en-US', { 
    weekday: 'short', month: 'short', day: 'numeric', year: 'numeric' 
  });
  
  const formattedTime = time.toLocaleTimeString('en-US', { 
    hour: '2-digit', minute: '2-digit', second: '2-digit' 
  });

  return (
    <header className="bg-white border-b border-gray-100 shadow-sm sticky top-0 z-10 transition-all duration-300">
      <div className="flex justify-between items-center px-4 md:px-6 py-2.5">
        
        {/* Left Side: Toggle */}
        <div className="flex items-center">
          <button 
            className="p-2 text-gray-500 hover:text-gray-900 rounded-md hover:bg-gray-100 transition-colors"
            onClick={() => setIsSidebarOpen(prev => !prev)}
            title="Toggle Sidebar"
          >
            <Menu className="h-[22px] w-[22px]" />
          </button>
        </div>

        {/* Right Side: Date/Time + Admin Profile */}
        <div className="flex items-center space-x-4 sm:space-x-6">
          
          {/* Live Date and Time (Modern Look) */}
          <div className="hidden lg:flex flex-col text-right">
            <span className="text-[17px] font-extrabold text-[#1e3a5f] tracking-tight tabular-nums leading-tight">
              {formattedTime}
            </span>
            <span className="text-[11px] font-bold text-gray-400 tracking-wider uppercase leading-tight">
              {formattedDate}
            </span>
          </div>

          <div className="hidden lg:block h-8 w-px bg-gray-200"></div>

          {/* User Profile Block */}
          <div className="flex items-center space-x-4">
            <div className="flex items-center space-x-3 cursor-pointer group">
              <div className="w-10 h-10 rounded-full bg-slate-50 border border-slate-200 flex items-center justify-center shrink-0 group-hover:bg-slate-100 transition-colors shadow-sm">
                {/* Clean light gray matching screenshot precisely */}
              </div>
              <div className="flex flex-col text-left">
                <span className="text-[15px] font-bold text-[#1e3a5f] leading-tight group-hover:text-blue-700 transition-colors">
                  System Admin
                </span>
                <span className="text-[12px] font-semibold text-[#8a99af] leading-tight">
                  Admin
                </span>
              </div>
            </div>
            
            <button 
              onClick={handleLogout}
              className="bg-[#e24e46] hover:bg-[#d64038] text-white px-4 py-1.5 rounded-[4px] font-bold text-[14px] shadow-sm transition-all active:scale-95 ml-2"
            >
              Logout
            </button>
          </div>

        </div>
      </div>
    </header>
  );
};
