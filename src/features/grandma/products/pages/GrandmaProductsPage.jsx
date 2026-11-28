import { useState } from 'react';
import { FaPlus, FaSearch } from 'react-icons/fa';
import DataTable from '../../../../components/ui/DataTable';
import Modal from '../../../../components/ui/Modal';
import GrandmaProductForm from '../components/GrandmaProductForm';

const GrandmaProductsPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [activeSeason, setActiveSeason] = useState('الكل');

  const mockProducts = [
    { id: 1, name: 'مربى سفرجل', description: 'مربى طبيعي 100%', price: '12.50', size: 'MEDIUM', season: 'AUTUMN', stockQuantity: 50, image: '/uploads/images/sample.jpg' },
    { id: 2, name: 'دبس رمان', description: 'دبس رمان بيتي', price: '18.00', size: 'MEDIUM', season: 'AUTUMN', stockQuantity: 40, image: '/uploads/images/sample.jpg' },
    { id: 3, name: 'ورق عنب', description: 'ورق عنب مشكل', price: '15.00', size: 'LARGE', season: 'SPRING', stockQuantity: 30, image: '/uploads/images/sample.jpg' },
  ];

  const seasons = [
    { label: 'الكل', value: 'الكل' },
    { label: 'شتاء', value: 'WINTER' },
    { label: 'ربيع', value: 'SPRING' },
    { label: 'صيف', value: 'SUMMER' },
    { label: 'خريف', value: 'AUTUMN' },
    { label: 'العيد', value: 'EID' },
    { label: 'طوال السنة', value: 'ALL_YEAR' },
  ];

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.includes(searchTerm) || product.description.includes(searchTerm);
    const matchesSeason = activeSeason === 'الكل' || product.season === activeSeason;
    return matchesSearch && matchesSeason;
  });

  const columns = [
    { header: 'اسم المنتج', accessor: (row) => <span className="font-bold text-moune-green">{row.name}</span> },
    { header: 'الوصف', accessor: (row) => <span className="text-gray-600 text-sm">{row.description}</span> },
    { header: 'السعر (ل.س)', accessor: (row) => row.price },
    { 
      header: 'الحجم', 
      accessor: (row) => {
        const sizeMap = { SMALL: 'صغير', MEDIUM: 'وسط', LARGE: 'كبير' };
        return sizeMap[row.size] || row.size;
      }
    },
    { 
      header: 'الموسم', 
      accessor: (row) => {
        const seasonMap = { WINTER: 'شتاء', SPRING: 'ربيع', SUMMER: 'صيف', AUTUMN: 'خريف', EID: 'العيد', ALL_YEAR: 'طوال السنة' };
        return <span className="bg-moune-beige/30 text-moune-brown px-3 py-1 rounded-full text-xs font-bold">{seasonMap[row.season] || row.season}</span>;
      }
    },
    { header: 'الكمية', accessor: (row) => row.stockQuantity },
    {
      header: 'إجراءات',
      accessor: (row) => (
        <div className="flex gap-2">
          <button className="text-blue-600 hover:underline text-sm font-medium">تعديل</button>
          <button className="text-red-600 hover:underline text-sm font-medium">حذف</button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">منتجاتي</h1>
          <p className="text-gray-500 mt-1">إدارة منتجاتكِ التي تعرضينها في المنصة.</p>
        </div>
        <button onClick={() => setIsAddModalOpen(true)} className="bg-moune-green text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-800 transition">
          <FaPlus /> إضافة منتج
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <div className="relative w-full md:max-w-md">
          <span className="absolute right-4 top-3 text-gray-400"><FaSearch /></span>
          <input 
            type="text" 
            placeholder="البحث باسم المنتج..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white"
          />
        </div>
        
        <div className="flex gap-2 overflow-x-auto pb-2 md:pb-0">
          {seasons.map(season => (
            <button
              key={season.value}
              onClick={() => setActiveSeason(season.value)}
              className={`px-4 py-2 rounded-lg text-sm font-bold whitespace-nowrap transition-colors ${
                activeSeason === season.value 
                  ? 'bg-moune-brown text-white' 
                  : 'bg-white text-gray-600 border border-gray-200 hover:bg-gray-50'
              }`}
            >
              {season.label}
            </button>
          ))}
        </div>
      </div>

      <DataTable columns={columns} data={filteredProducts} itemsPerPage={5} />

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="إضافة منتج جديد">
        <GrandmaProductForm 
          submitText="حفظ المنتج" 
          onCancel={() => setIsAddModalOpen(false)} 
          onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }} 
        />
      </Modal>
    </div>
  );
};

export default GrandmaProductsPage;