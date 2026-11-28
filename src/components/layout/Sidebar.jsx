import { NavLink } from 'react-router-dom';
import { FaTimes } from 'react-icons/fa';
import logo from '../../assets/logo.png';

const Sidebar = ({ isOpen, onClose, role }) => {
  const adminLinks = [
    { name: 'الرئيسية', path: '/admin/dashboard' },
    { name: 'إدارة الجدات', path: '/admin/grandmas' },
    { name: 'المنتجات والوجبات', path: '/admin/products' },
    { name: 'الصناديق', path: '/admin/boxes' },
    { name: 'الطلبات', path: '/admin/orders' },
    { name: 'الاشتراكات', path: '/admin/subscriptions' },
  ];

  const grandmaLinks = [
    // { name: 'الرئيسية', path: '/grandma/dashboard' },
    { name: 'منتجاتي', path: '/grandma/products' },
    { name: 'صناديقي', path: '/grandma/boxes' },
    { name: 'طلباتي', path: '/grandma/orders' },
    { name: 'محفظتي', path: '/grandma/wallet' },
    { name: 'بياناتي', path: '/grandma/profile' },
  ];

  const navLinks = role === 'grandma' ? grandmaLinks : adminLinks;

  return (
    <>
      {isOpen && (
        <div className="fixed inset-0 bg-black/50 z-40 lg:hidden" onClick={onClose}></div>
      )}

      <aside className={`
        fixed top-0 right-0 h-screen w-64 bg-moune-beige text-moune-brown flex flex-col shadow-2xl z-50 transition-transform duration-300 ease-in-out
        lg:static lg:translate-x-0
        ${isOpen ? 'translate-x-0' : 'translate-x-full'}
      `}>
        <div className="h-30 flex items-center justify-between border-b border-moune-brown/20 p-6">
          <div className="flex-1 flex justify-center">
            <img src={logo} alt="شعار مونة الجدات" className="h-full object-contain" />
          </div>
          <button onClick={onClose} className="lg:hidden text-moune-brown hover:text-red-600">
            <FaTimes size={24} />
          </button>
        </div>
        
        <nav className="flex-1 px-4 py-6 space-y-2 overflow-y-auto">
          {navLinks.map((link) => (
            <NavLink
              key={link.path}
              to={link.path}
              onClick={onClose}
              className={({ isActive }) =>
                `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors font-medium ${
                  isActive
                    ? 'bg-moune-green text-white font-bold'
                    : 'hover:bg-moune-brown/10 text-moune-brown'
                }`
              }
            >
              {link.name}
            </NavLink>
          ))}
        </nav>
      </aside>
    </>
  );
};

export default Sidebar;