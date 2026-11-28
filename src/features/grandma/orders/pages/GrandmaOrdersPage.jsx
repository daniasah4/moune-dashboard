import { useState } from 'react';
import { FaSearch, FaEye } from 'react-icons/fa';
import DataTable from '../../../../components/ui/DataTable';
import Modal from '../../../../components/ui/Modal';

const GrandmaOrdersPage = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [activeCategory, setActiveCategory] = useState('الكل');
  const [isDetailsModalOpen, setIsDetailsModalOpen] = useState(false);
  const [selectedOrder, setSelectedOrder] = useState(null);

  // هاد شكل البيانات الوهمية (محاكاة لشكل الـ API بالزبط)
  const mockOrders = [
    { 
      id: 101, 
      orderType: 'NORMAL', 
      status: 'PAID', 
      earnings: '67.50', 
      settled: false, 
      createdAt: '2026-11-28', 
      items: [
        { name: 'مربى سفرجل', quantity: 2, price: '12.50' },
        { name: 'دبس رمان', quantity: 1, price: '18.00' }
      ] 
    },
    { 
      id: 102, 
      orderType: 'SUBSCRIPTION', 
      status: 'PREPARING', 
      earnings: '76.50', 
      settled: false, 
      createdAt: '2026-11-28', 
      items: [
        { name: 'كبة مقلية', quantity: 3, price: '15.00' }
      ] 
    },
    { 
      id: 103, 
      orderType: 'NORMAL', 
      status: 'DELIVERED', 
      earnings: '45.00', 
      settled: true, 
      createdAt: '2026-11-27', 
      items: [
        { name: 'ورق عنب', quantity: 1, price: '15.00' }
      ] 
    },
  ];

  const categories = ['الكل', 'قيد التجهيز', 'قيد التوصيل', 'مكتمل'];

  const filteredOrders = mockOrders.filter(order => {
    const matchesSearch = order.id.toString().includes(searchTerm);
    let matchesCategory = true;
    if (activeCategory === 'قيد التجهيز') matchesCategory = order.status === 'PREPARING';
    if (activeCategory === 'قيد التوصيل') matchesCategory = order.status === 'SHIPPED';
    if (activeCategory === 'مكتمل') matchesCategory = order.status === 'DELIVERED';
    return matchesSearch && matchesCategory;
  });

  const handleViewDetails = (order) => {
    setSelectedOrder(order);
    setIsDetailsModalOpen(true);
  };

  const columns = [
    { header: 'رقم الطلب', accessor: (row) => <span className="font-bold text-moune-green">ORD-{row.id}</span> },
    { 
      header: 'نوع الطلب', 
      accessor: (row) => {
        const typeMap = { NORMAL: 'عادي', SUBSCRIPTION: 'اشتراك', SPECIAL: 'خاص' };
        return <span className="text-moune-brown font-medium">{typeMap[row.orderType] || row.orderType}</span>;
      }
    },
    { header: 'التاريخ', accessor: (row) => <span className="text-gray-500 text-sm">{row.createdAt}</span> },
    { 
      header: 'حالة الطلب', 
      accessor: (row) => {
        const statusMap = { 
          PENDING: { text: 'قيد الانتظار', color: 'bg-gray-100 text-gray-700' },
          PAID: { text: 'مدفوع', color: 'bg-blue-100 text-blue-700' },
          PREPARING: { text: 'قيد التجهيز', color: 'bg-yellow-100 text-yellow-700' },
          SHIPPED: { text: 'قيد التوصيل', color: 'bg-indigo-100 text-indigo-700' },
          DELIVERED: { text: 'مكتمل', color: 'bg-green-100 text-green-700' },
          CANCELLED: { text: 'ملغي', color: 'bg-red-100 text-red-700' },
        };
        const status = statusMap[row.status] || { text: row.status, color: 'bg-gray-100' };
        return <span className={`px-3 py-1 rounded-full text-xs font-bold ${status.color}`}>{status.text}</span>;
      }
    },
    { header: 'أرباحي المتوقعة (ل.س)', accessor: (row) => <span className="font-bold text-moune-brown">{row.earnings}</span> },
    { 
      header: 'حالة التسوية', 
      accessor: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.settled ? 'bg-green-100 text-green-700' : 'bg-orange-100 text-orange-700'}`}>
          {row.settled ? 'تم التحويل' : 'قيد الانتظار'}
        </span>
      )
    },
    // الإضافة الوحيدة: زر العرض
    {
      header: 'تفاصيل الطلب',
      accessor: (row) => (
        <button onClick={() => handleViewDetails(row)} className="flex items-center gap-1 text-blue-600 hover:underline text-sm font-medium">
          <FaEye /> عرض
        </button>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">طلباتي</h1>
          <p className="text-gray-500 mt-1">متابعة الطلبات الواردة التي تحتوي على منتجاتكِ.</p>
        </div>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <div className="relative w-full md:max-w-md">
          <span className="absolute right-4 top-3 text-gray-400"><FaSearch /></span>
          <input 
            type="text" 
            placeholder="البحث برقم الطلب..." 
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

      <Modal isOpen={isDetailsModalOpen} onClose={() => setIsDetailsModalOpen(false)} title={`تفاصيل الطلب ORD-${selectedOrder?.id}`}>
        {selectedOrder && (
          <div className="space-y-4">
            <div className="bg-gray-50 p-4 rounded-lg">
              <p className="text-sm text-gray-500 mb-3">محتوى الطلب</p>
              <ul className="space-y-3">
                {selectedOrder.items.map((item, index) => (
                  <li key={index} className="flex justify-between items-center border-b border-gray-200 pb-3 last:border-0 last:pb-0">
                    <div>
                      <p className="font-bold text-gray-800">{item.name}</p>
                      <p className="text-xs text-gray-500">{item.price} ل.س</p>
                    </div>
                    <span className="bg-moune-beige/40 text-moune-brown px-3 py-1 rounded-lg text-sm font-bold">
                      {item.quantity} قطعة
                    </span>
                  </li>
                ))}
              </ul>
            </div>
            <button onClick={() => setIsDetailsModalOpen(false)} className="w-full bg-moune-green text-white py-2 rounded-lg hover:bg-green-800 transition mt-4">
              إغلاق
            </button>
          </div>
        )}
      </Modal>
    </div>
  );
};

export default GrandmaOrdersPage;