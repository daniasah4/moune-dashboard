import { useState } from 'react';
import { FaPlus, FaSearch } from 'react-icons/fa';
import DataTable from '../../../components/ui/DataTable';
import Modal from '../../../components/ui/Modal';
import BoxForm from '../components/BoxForm';

const BoxesPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedBox, setSelectedBox] = useState(null);
  const [activeCategory, setActiveCategory] = useState('الكل');

  const mockBoxes = [
    { id: 1, name: 'صندوق شتاء الشام', grandma: 'أم أحمد', type: 'موسمي', price: '450', status: 'متوفر' },
    { id: 2, name: 'صندوق العيد', grandma: 'أم محمد', type: 'جاهز', price: '350', status: 'متوفر' },
    { id: 3, name: 'صندوق جدة مخصص', grandma: 'أم خالد', type: 'مخصص', price: '600', status: 'غير متوفر' },
    { id: 4, name: 'صندوق المونة الأساسي', grandma: 'أم أحمد', type: 'جاهز', price: '250', status: 'متوفر' },
  ];

  const categories = ['الكل', 'جاهز', 'مخصص', 'موسمي'];

  const filteredBoxes = mockBoxes.filter(box => {
    const matchesSearch = box.name.includes(searchTerm) || box.grandma.includes(searchTerm);
    const matchesCategory = activeCategory === 'الكل' || box.type === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEditClick = (box) => {
    setSelectedBox(box);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (box) => {
    setSelectedBox(box);
    setIsDeleteModalOpen(true);
  };

  const columns = [
    { header: 'اسم الصندوق', accessor: (row) => <span className="font-bold text-moune-green">{row.name}</span> },
    { header: 'الجدات', accessor: (row) => row.grandma },
    { 
      header: 'النوع', 
      accessor: (row) => (
        <span className="bg-moune-beige/30 text-moune-brown px-3 py-1 rounded-full text-xs font-bold">{row.type}</span>
      )
    },
    { header: 'السعر (ل.س)', accessor: (row) => row.price },
    { 
      header: 'الحالة', 
      accessor: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.status === 'متوفر' ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {row.status}
        </span>
      )
    },
    {
      header: 'إجراءات',
      accessor: (row) => (
        <div className="flex gap-2">
          <button onClick={() => handleEditClick(row)} className="text-blue-600 hover:underline text-sm font-medium">تعديل</button>
          <button onClick={() => handleDeleteClick(row)} className="text-red-600 hover:underline text-sm font-medium">حذف</button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">إدارة الصناديق</h1>
          <p className="text-gray-500 mt-1">عرض وإدارة صناديق الجدات (الجاهزة والمخصصة والموسمية).</p>
        </div>
        <button onClick={() => setIsAddModalOpen(true)} className="bg-moune-green text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-800 transition">
          <FaPlus /> إضافة صندوق
        </button>
      </div>

      <div className="flex flex-col md:flex-row gap-4 justify-between mb-6">
        <div className="relative w-full md:max-w-md">
          <span className="absolute right-4 top-3 text-gray-400"><FaSearch /></span>
          <input 
            type="text" 
            placeholder="البحث باسم الصندوق أو الجدة..." 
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

      <DataTable columns={columns} data={filteredBoxes} itemsPerPage={5} />

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="إضافة صندوق جديد">
        <BoxForm submitText="حفظ الصندوق" onCancel={() => setIsAddModalOpen(false)} onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }} />
      </Modal>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="تعديل الصندوق">
        <BoxForm initialData={selectedBox} submitText="حفظ التعديلات" onCancel={() => setIsEditModalOpen(false)} onSubmit={(e) => { e.preventDefault(); setIsEditModalOpen(false); }} />
      </Modal>

      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="تأكيد الحذف">
        <div className="text-center space-y-4">
          <p className="text-gray-600 text-lg">هل أنت متأكد من حذف الصندوق <span className="font-bold text-red-600">"{selectedBox?.name}"</span>؟</p>
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={() => setIsDeleteModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition">إلغاء</button>
            <button type="button" className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">نعم، احذف</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default BoxesPage;