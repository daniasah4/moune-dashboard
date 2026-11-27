import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import DataTable from '../../../components/ui/DataTable';
import Modal from '../../../components/ui/Modal';
import SubscriptionForm from '../components/SubscriptionForm';

const SubscriptionsPage = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedSubscription, setSelectedSubscription] = useState(null);
  const [activeCategory, setActiveCategory] = useState('الكل');

  const mockSubscriptions = [
    { id: 'SUB-001', customer: 'أحمد خالد', duration: '30 يوم', startDate: '2026-11-01', endDate: '2026-12-01', status: 'نشط' },
    { id: 'SUB-002', customer: 'سارة محمد', duration: '7 أيام', startDate: '2026-11-20', endDate: '2026-11-27', status: 'منتهي' },
    { id: 'SUB-003', customer: 'ليلى حسن', duration: '30 يوم', startDate: '2026-11-15', endDate: '2026-12-15', status: 'نشط' },
    { id: 'SUB-004', customer: 'محمد علي', duration: '7 أيام', startDate: '2026-11-25', endDate: '2026-12-02', status: 'نشط' },
  ];

  const categories = ['الكل', 'نشط', 'منتهي'];

  const filteredSubscriptions = mockSubscriptions.filter(sub => {
    const matchesSearch = sub.id.includes(searchTerm) || sub.customer.includes(searchTerm);
    const matchesCategory = activeCategory === 'الكل' || sub.status === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEditClick = (subscription) => {
    setSelectedSubscription(subscription);
    setIsEditModalOpen(true);
  };

  const columns = [
    { header: 'رقم الاشتراك', accessor: (row) => <span className="font-bold text-moune-green">{row.id}</span> },
    { header: 'العميل', accessor: (row) => row.customer },
    { header: 'المدة', accessor: (row) => <span className="bg-moune-beige/30 text-moune-brown px-3 py-1 rounded-full text-xs font-bold">{row.duration}</span> },
    { header: 'تاريخ البداية', accessor: (row) => <span className="text-gray-500 text-sm">{row.startDate}</span> },
    { header: 'تاريخ النهاية', accessor: (row) => <span className="text-gray-500 text-sm">{row.endDate}</span> },
    { 
      header: 'الحالة', 
      accessor: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.status === 'نشط' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {row.status}
        </span>
      )
    },
    {
      header: 'إجراءات',
      accessor: (row) => (
        <div className="flex gap-2">
          <button onClick={() => handleEditClick(row)} className="text-blue-600 hover:underline text-sm font-medium">تجديد</button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">إدارة الاشتراكات</h1>
          <p className="text-gray-500 mt-1">متابعة اشتراكات العملاء وتجديدها يدوياً.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <div className="relative w-full md:max-w-md">
          <span className="absolute right-4 top-3 text-gray-400"><FaSearch /></span>
          <input 
            type="text" 
            placeholder="البحث برقم الاشتراك أو اسم العميل..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {categories.map(cat => (
            <button
              key={cat}
              onClick={() => setActiveCategory(cat)}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                activeCategory === cat 
                  ? 'bg-moune-brown text-white' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {cat}
            </button>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={filteredSubscriptions} itemsPerPage={5} />

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title={`تجديد اشتراك ${selectedSubscription?.customer}`}>
        <SubscriptionForm 
          initialData={selectedSubscription} 
          submitText="تأكيد التجديد" 
          onCancel={() => setIsEditModalOpen(false)} 
          onSubmit={(e) => { e.preventDefault(); setIsEditModalOpen(false); }} 
        />
      </Modal>
    </div>
  );
};

export default SubscriptionsPage;