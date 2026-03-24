import React, { useState, useEffect } from 'react';
import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import logo from '../assets/logo.png';
import { 
  LayoutDashboard, 
  Briefcase, 
  ShoppingCart,
  Tag,
  CreditCard,
  BarChart2,
  Shield,
  X,
  LogOut,
  ChevronDown,
  ChevronUp
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';

const navigation = [
  { name: 'Dashboard', to: '/', icon: LayoutDashboard },
  { 
    name: 'Inventory', 
    icon: Briefcase,
    children: [
      { name: 'Products', to: '/products' },
      { name: 'Stock Management', to: '/inventory' },
      { name: 'Category', to: '/category' },
      { name: 'Barcode Print', to: '/barcode-print' }
    ]
  },
  { 
    name: 'Purchasing', 
    icon: ShoppingCart, 
    children: [
      { name: 'Goods Purcherse Note', to: '/gpn' },
      { name: 'Goods Receive Note', to: '/grn' },
      { name: 'Supplier Return', to: '/supplier-returns' },
      { name: 'Supplier', to: '/suppliers' }
    ]
  },
  { 
    name: 'Sales', 
    icon: Tag, 
    children: [
      { name: 'Invoices', to: '/billing' },
      { name: 'Customer', to: '/customers' }
    ]
  },
  { 
    name: 'Accounts', 
    icon: CreditCard, 
    children: [
      { name: 'Cash Register', to: '/cash' }
    ]
  },
  { 
    name: 'Reports', 
    icon: BarChart2, 
    children: [
      { name: 'System Reports', to: '/reports' }
    ]
  },
  { 
    name: 'Security', 
    icon: Shield, 
    children: [
      { name: 'Settings', to: '/settings' }
    ]
  }
];

export const Sidebar = ({ isSidebarOpen, setIsSidebarOpen }) => {
  const { logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();
  const [openMenus, setOpenMenus] = useState({});

  useEffect(() => {
    navigation.forEach(item => {
      if (item.children) {
        const isChildActive = item.children.some(child => location.pathname === child.to);
        if (isChildActive) {
          setOpenMenus(prev => ({ ...prev, [item.name]: true }));
        }
      }
    });
  }, [location.pathname]);

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  const toggleMenu = (name) => {
    setOpenMenus(prev => ({ ...prev, [name]: !prev[name] }));
  };

  return (
    <aside 
      className={`fixed inset-y-0 left-0 z-40 bg-[#1c2434] text-[#8a99af] shadow-xl transform transition-all duration-300 lg:static overflow-y-auto overflow-x-hidden flex flex-col shrink-0 w-[240px] ${
        isSidebarOpen ? 'translate-x-0 ml-0' : '-translate-x-full lg:translate-x-0 lg:-ml-[240px]'
      }`}
    >
      <div className="flex items-center justify-between p-5 py-6">
        <div className="flex items-center space-x-3">
          <img src={logo} alt="Cey-POS Logo" className="h-8 max-w-full object-contain bg-white rounded-md p-0.5" />
          <span className="text-xl font-bold text-white tracking-wide">Cey-POS</span>
        </div>
        <button 
          className="lg:hidden p-1 rounded-md text-[#8a99af] hover:text-white" 
          onClick={() => setIsSidebarOpen(false)}
        >
          <X size={24} />
        </button>
      </div>

      <nav className="flex-1 px-4 py-2 space-y-1">
        {navigation.map((item) => {
          if (item.children) {
            const isMenuOpen = openMenus[item.name];
            const isChildActive = item.children.some(child => location.pathname === child.to);
            
            return (
              <div key={item.name} className="flex flex-col mb-1.5">
                <button 
                  onClick={() => toggleMenu(item.name)}
                  className={`flex items-center justify-between w-full px-4 py-2.5 rounded-sm transition-colors font-medium text-[15px] ${
                    isChildActive || isMenuOpen ? 'text-white bg-[#333a48]' : 'hover:text-white hover:bg-[#333a48]'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <item.icon className={`h-[18px] w-[18px] ${isChildActive || isMenuOpen ? 'text-white' : 'text-[#8a99af]'}`} strokeWidth={2} />
                    <span>{item.name}</span>
                  </div>
                  {isMenuOpen ? <ChevronUp size={16} /> : <ChevronDown size={16} />}
                </button>
                
                {isMenuOpen && (
                  <div className="mt-1 flex flex-col space-y-0.5 relative">
                    {/* Left line to mimic nested folder look */}
                    <div className="absolute left-[23px] top-0 bottom-0 w-px bg-[#333a48]"></div>
                    {item.children.map(child => (
                      <NavLink
                        key={child.name}
                        to={child.to}
                        className={({ isActive }) =>
                          `flex items-center pl-10 pr-4 py-2 rounded-sm transition-colors text-sm font-medium ${
                            isActive 
                              ? 'text-white font-semibold' 
                              : 'text-[#8a99af] hover:text-white hover:bg-[#333a48]/50'
                          }`
                        }
                      >
                        {child.name}
                      </NavLink>
                    ))}
                  </div>
                )}
              </div>
            );
          }

          return (
            <NavLink
              key={item.name}
              to={item.to}
              className={({ isActive }) =>
                `flex items-center space-x-3 px-4 py-2.5 rounded-sm transition-colors font-medium text-[15px] mb-1.5 ${
                  isActive 
                    ? 'text-white bg-[#333a48]' 
                    : 'text-[#8a99af] hover:text-white hover:bg-[#333a48]'
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <item.icon className={`h-[18px] w-[18px] ${isActive ? 'text-white' : 'text-[#8a99af]'}`} strokeWidth={2} />
                  <span>{item.name}</span>
                </>
              )}
            </NavLink>
          );
        })}
      </nav>
    </aside>
  );
};
