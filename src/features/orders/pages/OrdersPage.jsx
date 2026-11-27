import { useState } from 'react';
import { FaSearch } from 'react-icons/fa';
import DataTable from '../../../components/ui/DataTable';
import Modal from '../../../components/ui/Modal';
import OrderForm from '../components/OrderForm';

const OrdersPage = () => {
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedOrder, setSelectedOrder] = useState(null);
  const [activeCategory, setActiveCategory] = useState('الكل');

  const mockOrders = [
    { id: 'ORD-001', customer: 'سارة محمد', type: 'صندوق جدة', amount: '250', status: 'مكتمل', date: '2026-11-27' },
    { id: 'ORD-002', customer: 'أحمد خالد', type: 'اشتراك شهري', amount: '500', status: 'قيد التجهيز', date: '2026-11-28' },
    { id: 'ORD-003', customer: 'ليلى حسن', type: 'مونة موسمية', amount: '120', status: 'قيد التوصيل', date: '2026-11-28' },
    { id: 'ORD-004', customer: 'محمد علي', type: 'طلب تموين', amount: '1500', status: 'قيد التجهيز', date: '2026-11-28' },
    { id: 'ORD-005', customer: 'نور الهدى', type: 'طلب مغتربين', amount: '300', status: 'ملغي', date: '2026-11-26' },
  ];

  const categories = ['الكل', 'صندوق جدة', 'اشتراك شهري', 'مونة موسمية', 'طلب تموين', 'طلب مغتربين'];

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.includes(searchTerm) || order.customer.includes(searchTerm);
    const matchesCategory = activeCategory === 'الكل' || order.type === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEditClick = (order) => {
    setSelectedOrder(order);
    setIsEditModalOpen(true);
  };

  const columns = [
    { header: 'رقم الطلب', accessor: (row) => <span className="font-bold text-moune-green">{row.id}</span> },
    { header: 'العميل', accessor: (row) => row.customer },
    { header: 'النوع', accessor: (row) => <span className="text-moune-brown font-medium">{row.type}</span> },
    { header: 'المبلغ (ل.س)', accessor: (row) => row.amount },
    { header: 'التاريخ', accessor: (row) => <span className="text-gray-500 text-sm">{row.date}</span> },
    { 
      header: 'الحالة', 
      accessor: (row) => {
        let colorClass = '';
        if (row.status === 'مكتمل') colorClass = 'bg-green-100 text-green-700';
        else if (row.status === 'قيد التجهيز') colorClass = 'bg-yellow-100 text-yellow-700';
        else if (row.status === 'قيد التوصيل') colorClass = 'bg-blue-100 text-blue-700';
        else colorClass = 'bg-red-100 text-red-700';

        return <span className={`px-3 py-1 rounded-full text-xs font-bold ${colorClass}`}>{row.status}</span>;
      }
    },
    {
      header: 'إجراءات',
      accessor: (row) => (
        <div className="flex gap-2">
          <button onClick={() => handleEditClick(row)} className="text-blue-600 hover:underline text-sm font-medium">تحديث الحالة</button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">إدارة الطلبات</h1>
          <p className="text-gray-500 mt-1">متابعة وتحديث حالات الطلبات (العادية، التموين، المغتربين).</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <div className="relative w-full md:max-w-md">
          <span className="absolute right-4 top-3 text-gray-400"><FaSearch /></span>
          <input 
            type="text" 
            placeholder="البحث برقم الطلب أو اسم العميل..." 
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

      <DataTable columns={columns} data={filteredOrders} itemsPerPage={5} />

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title={`تحديث حالة الطلب ${selectedOrder?.id}`}>
        <OrderForm 
          initialData={selectedOrder} 
          submitText="تحديث الحالة" 
          onCancel={() => setIsEditModalOpen(false)} 
          onSubmit={(e) => { e.preventDefault(); setIsEditModalOpen(false); }} 
        />
      </Modal>
    </div>
  );
};

export default OrdersPage;