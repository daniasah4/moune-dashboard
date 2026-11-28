import { useState } from 'react';
import { FaPlus, FaSearch, FaMicrophone, FaQrcode } from 'react-icons/fa';
import DataTable from '../../../../components/ui/DataTable';
import Modal from '../../../../components/ui/Modal';
import VoiceMessageForm from '../components/VoiceMessageForm';

const GrandmaBoxesPage = () => {
  const [isAddBoxModalOpen, setIsAddBoxModalOpen] = useState(false);
  const [isVoiceModalOpen, setIsVoiceModalOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const mockBoxes = [
    { id: 1, name: 'صندوق شتاء الشام', totalPrice: '50.00', season: 'WINTER', isAvailable: true, itemsCount: 3 },
    { id: 2, name: 'صندوق معمول العيد', totalPrice: '35.00', season: 'EID', isAvailable: true, itemsCount: 2 },
    { id: 3, name: 'صندوق المونة الأساسي', totalPrice: '25.00', season: 'ALL_YEAR', isAvailable: false, itemsCount: 4 },
  ];

  const mockVoiceMessages = [
    { id: 1, title: 'وصية أم أحمد لصندوق شتاء الشام', durationSec: 12, qrToken: 'a1b2c3d4e5f6g7h8i9j0k1l2m3n4o5p6', scanCount: 5 },
    { id: 2, title: 'حكاية معمول العيد', durationSec: 8, qrToken: 'z9y8x7w6v5u4t3s2r1q0p9o8n7m6l5k4', scanCount: 2 },
  ];

  const filteredBoxes = mockBoxes.filter(box => 
    box.name.includes(searchTerm)
  );

  const columns = [
    { header: 'اسم الصندوق', accessor: (row) => <span className="font-bold text-moune-green">{row.name}</span> },
    { header: 'السعر (ل.س)', accessor: (row) => row.totalPrice },
    { 
      header: 'الموسم', 
      accessor: (row) => {
        const seasonMap = { WINTER: 'شتاء', SPRING: 'ربيع', SUMMER: 'صيف', AUTUMN: 'خريف', EID: 'العيد', ALL_YEAR: 'طوال السنة' };
        return <span className="bg-moune-beige/30 text-moune-brown px-3 py-1 rounded-full text-xs font-bold">{seasonMap[row.season] || row.season}</span>;
      }
    },
    { header: 'عدد المنتجات', accessor: (row) => `${row.itemsCount} منتجات` },
    { 
      header: 'الحالة', 
      accessor: (row) => (
        <span className={`px-3 py-1 rounded-full text-xs font-bold ${row.isAvailable ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'}`}>
          {row.isAvailable ? 'متوفر' : 'غير متوفر'}
        </span>
      )
    },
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
    <div className="space-y-8">
      
      {/* قسم الصناديق */}
      <div>
        <div className="flex justify-between items-center mb-8">
          <div>
            <h1 className="text-2xl font-bold text-gray-800">صناديقي</h1>
            <p className="text-gray-500 mt-1">إدارة الصناديق التي تعرضينها في المنصة.</p>
          </div>
          <button onClick={() => setIsAddBoxModalOpen(true)} className="bg-moune-green text-white px-6 py-2 rounded-lg flex items-center gap-2 hover:bg-green-800 transition">
            <FaPlus /> إضافة صندوق
          </button>
        </div>

        <div className="mb-6 relative max-w-md">
          <span className="absolute right-4 top-3 text-gray-400"><FaSearch /></span>
          <input 
            type="text" 
            placeholder="البحث باسم الصندوق..." 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pr-10 pl-4 py-2 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-1 focus:ring-moune-green bg-white"
          />
        </div>

        <DataTable columns={columns} data={filteredBoxes} itemsPerPage={5} />
      </div>

      {/* قسم الرسائل الصوتية */}
      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-lg font-bold text-moune-green flex items-center gap-2">
            <FaMicrophone /> رسائلي الصوتية
          </h3>
          <button onClick={() => setIsVoiceModalOpen(true)} className="bg-moune-beige text-moune-brown px-4 py-2 rounded-lg flex items-center gap-2 hover:bg-moune-beige/80 transition font-bold text-sm">
            <FaPlus /> إضافة رسالة
          </button>
        </div>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {mockVoiceMessages.map(msg => (
            <div key={msg.id} className="border border-gray-200 p-4 rounded-lg flex flex-col gap-3 hover:shadow-md transition bg-gray-50">
              <div className="flex justify-between items-start">
                <h4 className="font-bold text-gray-800">{msg.title}</h4>
                <span className="bg-moune-green/10 text-moune-green px-2 py-1 rounded text-xs font-bold">{msg.durationSec} ثانية</span>
              </div>
              
              <div className="flex justify-between items-center mt-2 pt-3 border-t border-gray-200">
                <span className="text-xs text-gray-500 flex items-center gap-1">
                  <FaQrcode /> تم المسح {msg.scanCount} مرات
                </span>
                <button className="text-sm text-moune-brown font-bold hover:underline flex items-center gap-1">
                  <FaQrcode /> عرض الرمز
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* الـ Modals */}
      <Modal isOpen={isAddBoxModalOpen} onClose={() => setIsAddBoxModalOpen(false)} title="إضافة صندوق جديد">
        <div className="text-center text-gray-500 py-10">سيتم إضافة نموذج الصندوق هنا قريباً</div>
      </Modal>

      <Modal isOpen={isVoiceModalOpen} onClose={() => setIsVoiceModalOpen(false)} title="إضافة رسالة صوتية جديدة">
        <VoiceMessageForm 
          submitText="رفع الرسالة" 
          onCancel={() => setIsVoiceModalOpen(false)} 
          onSubmit={(e) => { e.preventDefault(); setIsVoiceModalOpen(false); }} 
        />
      </Modal>
    </div>
  );
};

export default GrandmaBoxesPage;