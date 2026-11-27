import { useState } from 'react';
import { FaPlus, FaSearch } from 'react-icons/fa';
import DataTable from '../../../components/ui/DataTable';
import Modal from '../../../components/ui/Modal';
import GrandmaForm from '../components/GrandmaForm';

const GrandmasPage = () => {
  const [isAddModalOpen, setIsAddModalOpen] = useState(false);
  const [isEditModalOpen, setIsEditModalOpen] = useState(false);
  const [isDeleteModalOpen, setIsDeleteModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedGrandma, setSelectedGrandma] = useState(null);

  const mockGrandmas = [
    { id: 1, name: 'أم أحمد', email: 'om.ahmad@test.com', phone: '0991234567', status: 'نشط' },
    { id: 2, name: 'أم محمد', email: 'om.mohammad@test.com', phone: '0987654321', status: 'نشط' },
    { id: 3, name: 'أم خالد', email: 'om.khaled@test.com', phone: '0955555555', status: 'موقوف' },
  ];

  const filteredGrandmas = mockGrandmas.filter(grandma => 
    grandma.name.includes(searchTerm) || grandma.email.includes(searchTerm)
  );

  const handleEditClick = (grandma) => {
    setSelectedGrandma(grandma);
    setIsEditModalOpen(true);
  };

  const handleDeleteClick = (grandma) => {
    setSelectedGrandma(grandma);
    setIsDeleteModalOpen(true);
  };

  const columns = [
    { header: 'الاسم', accessor: (row) => row.name },
    { header: 'البريد الإلكتروني', accessor: (row) => row.email },
    { header: 'رقم الهاتف', accessor: (row) => row.phone },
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
          <button onClick={() => handleEditClick(row)} className="text-blue-600 hover:underline text-sm font-medium">تعديل</button>
          <button onClick={() => handleDeleteClick(row)} className="text-red-600 hover:underline text-sm font-medium">حظر</button>
        </div>
      )
    }
  ];

  return (
    <div>
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className="text-2xl font-bold text-gray-800">إدارة الجدات</h1>
          <p className="text-gray-500 mt-1">عرض وإدارة حسابات الجدات المسجلات في المنصة.</p>
        </div>
        <button onClick={() => setIsAddModalOpen(true)} className="bg-moune-green text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-800 transition">
          <FaPlus /> إضافة جدة
        </button>
      </div>

      <div className="mb-6 relative max-w-md">
        <span className="absolute right-4 top-3 text-gray-400"><FaSearch /></span>
        <input 
          type="text" 
          placeholder="البحث بالاسم أو البريد..." 
          value={searchTerm}
          onChange={(e) => setSearchTerm(e.target.value)}
          className="w-full pr-10 pl-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white"
        />
      </div>

      <DataTable columns={columns} data={filteredGrandmas} />

      <Modal isOpen={isAddModalOpen} onClose={() => setIsAddModalOpen(false)} title="إضافة جدة جديدة">
        <GrandmaForm 
          submitText="حفظ الجدة" 
          onCancel={() => setIsAddModalOpen(false)} 
          onSubmit={(e) => { e.preventDefault(); setIsAddModalOpen(false); }} 
        />
      </Modal>

      <Modal isOpen={isEditModalOpen} onClose={() => setIsEditModalOpen(false)} title="تعديل بيانات الجدة">
        <GrandmaForm 
          initialData={selectedGrandma}
          submitText="حفظ التعديلات" 
          onCancel={() => setIsEditModalOpen(false)} 
          onSubmit={(e) => { e.preventDefault(); setIsEditModalOpen(false); }} 
        />
      </Modal>

      <Modal isOpen={isDeleteModalOpen} onClose={() => setIsDeleteModalOpen(false)} title="تأكيد الحظر">
        <div className="text-center space-y-4">
          <p className="text-gray-600 text-lg">هل أنت متأكد من حظر الجدة <span className="font-bold text-red-600">"{selectedGrandma?.name}"</span>؟</p>
          <div className="pt-4 flex gap-3">
            <button type="button" onClick={() => setIsDeleteModalOpen(false)} className="flex-1 bg-gray-100 text-gray-700 py-2 rounded-lg hover:bg-gray-200 transition">إلغاء</button>
            <button type="button" className="flex-1 bg-red-600 text-white py-2 rounded-lg hover:bg-red-700 transition">نعم، احظر</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default GrandmasPage;