import { useState } from 'react';
import { FaPlus, FaSearch } from 'react-icons/fa';
import DataTable from '../../../components/ui/DataTable';
import Modal from '../../../components/ui/Modal';
import ProductForm from '../components/ProductForm';

const ProductsPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedProduct, setSelectedProduct] = useState(null);
  const [activeCategory, setActiveCategory] = useState('الكل');

  const mockProducts = [
    { id: 1, name: 'كبة مقلية', grandma: 'أم أحمد', price: '150', status: 'متوفر', category: 'وجبات' },
    { id: 2, name: 'مربى سفرجل', grandma: 'أم محمد', price: '80', status: 'متوفر', category: 'مونة' },
    { id: 3, name: 'مخلل لفت', grandma: 'أم خالد', price: '40', status: 'غير متوفر', category: 'مونة' },
    { id: 4, name: 'معمول بالتمر', grandma: 'أم أحمد', price: '120', status: 'متوفر', category: 'حلويات' },
    { id: 5, name: 'ورق عنب', grandma: 'أم محمد', price: '180', status: 'متوفر', category: 'وجبات' },
    { id: 6, name: 'دبس رمان', grandma: 'أم خالد', price: '90', status: 'متوفر', category: 'مونة' },
  ];

  const categories = ['الكل', 'وجبات', 'مونة', 'حلويات'];

  const filteredProducts = mockProducts.filter(product => {
    const matchesSearch = product.name.includes(searchTerm) || product.grandma.includes(searchTerm);
    const matchesCategory = activeCategory === 'الكل' || product.category === activeCategory;
    return matchesSearch && matchesCategory;
  });

  const handleEditClick = (product) => {
    setSelectedProduct(product);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (product) => {
    setSelectedProduct(product);
    setIsDeleteModalOpen(true);
  };

  const columns = [
    { header: 'اسم المنتج', accessor: (row) => row.name },
    { header: 'التصنيف', accessor: (row) => <span className="text-moune-brown font-medium">{row.category}</span> },
    { header: 'الجدات', accessor: (row) => row.grandma },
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
          <h1 className="text-2xl font-bold text-gray-800">المنتجات والوجبات</h1>
          <p className="text-gray-500 mt-1">إدارة جميع المنتجات المسجلة في المنصة.</p>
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
            placeholder="البحث باسم المنتج أو الجدة..." 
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

      <DataTable columns={columns} data={filteredProducts} itemsPerPage={5} />

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="إضافة منتج جديد">
        <ProductForm submitText="حفظ المنتج" onCancel={() => setIsAddModalOpen(false)} onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }} />
      </Modal>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="تعديل المنتج">
        <ProductForm initialData={selectedProduct} submitText="حفظ التعديلات" onCancel={() => setIsEditModalOpen(false)} onSubmit={(e) => { e.preventDefault(); setIsEditModalOpen(false); }} />
      </Modal>

      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="تأكيد الحذف">
        <div className="text-center space-y-4">
          <p className="text-gray-600 text-lg">هل أنت متأكد من حذف المنتج <span className="font-bold text-red-600">"{selectedProduct?.name}"</span>؟</p>
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={() => setIsDeleteModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition">إلغاء</button>
            <button type="button" className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">نعم، احذف</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default ProductsPage;