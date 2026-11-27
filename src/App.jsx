import { useState } from 'react';
import { FaBars } from 'react-icons/fa';
import Sidebar from './components/layout/Sidebar';
import AppRoutes from './routes/AppRoutes';

function App() {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <div className="flex h-screen bg-moune-bg overflow-hidden">
      <Sidebar isOpen={isSidebarOpen} onClose={() => setIsSidebarOpen(false)} />
      
      <main className="flex-1 flex flex-col h-screen overflow-hidden">
        <div className="lg:hidden p-4 bg-moune-beige border-b border-moune-brown/20 flex items-center shadow-sm z-30">
          <button 
            onClick={() => setIsSidebarOpen(true)} 
            className="text-moune-brown hover:text-moune-green transition-colors p-2"
          >
            <FaBars size={24} />
          </button>
          <span className="font-bold text-moune-brown mr-4">لوحة التحكم</span>
        </div>

        <div className="flex-1 overflow-y-auto p-4 lg:p-8">
          <AppRoutes />
        </div>
      </main>
    </div>
  );
}

export default App;