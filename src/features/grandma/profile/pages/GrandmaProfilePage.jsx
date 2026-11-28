import { useState } from 'react';
import { FaCamera, FaUser, FaEnvelope, FaPhone, FaPen } from 'react-icons/fa';
import InputField from '../../../../components/ui/InputField';

const GrandmaProfilePage = () => {
  const [bio, setBio] = useState('أصنع المربيات والدبس من 40 سنة، بالطريقة اللي ورثتها عن أمي في حارات دمشق القديمة.');
  const [caption, setCaption] = useState('أم أحمد — مونة الشام بنَفَس الجدات');
  
  const user = {
    fullName: 'الجدة أم أحمد',
    email: 'um.ahmad@mouneh.local',
    phone: '+963933111222',
    avatarUrl: '', 
  };

  return (
    <div className="max-w-3xl mx-auto">
      {/* <div className="mb-8">
        <h1 className="text-2xl font-bold text-gray-800">إعدادات الحساب</h1>
        <p className="text-gray-500 mt-1">إدارة معلوماتك الشخصية وكيفية ظهورك في المنصة.</p>
      </div> */}

      <div className="bg-white rounded-2xl shadow-sm border border-gray-200 overflow-hidden">
        
        {/* قسم الصورة الشخصية */}
        <div className="p-8 border-b border-gray-100 flex flex-col md:flex-row items-center gap-8 bg-gray-50/50">
          <div className="relative">
            <div className="w-28 h-28 rounded-full bg-moune-beige flex items-center justify-center overflow-hidden border-4 border-white shadow-md">
              {user.avatarUrl ? (
                <img src={user.avatarUrl} alt="Avatar" className="w-full h-full object-cover" />
              ) : (
                <span className="text-4xl text-moune-brown font-bold">أ</span>
              )}
            </div>
            <label className="absolute bottom-0 right-0 bg-moune-green text-white p-2.5 rounded-full cursor-pointer hover:bg-green-800 transition shadow-lg border-2 border-white">
              <FaCamera size={14} />
              <input type="file" accept="image/*" className="hidden" />
            </label>
          </div>
          <div className="text-center md:text-right">
            <h2 className="text-xl font-bold text-gray-800">{user.fullName}</h2>
            <p className="text-gray-500 text-sm mt-1">{caption}</p>
            {/* <p className="text-xs text-gray-400 mt-2">JPG أو PNG، بحد أقصى 2 ميجابايت.</p> */}
          </div>
        </div>

        {/* قسم البيانات الأساسية (غير قابلة للتعديل) */}
        <div className="p-8 border-b border-gray-100">
          <h3 className="text-sm font-bold text-gray-400 uppercase tracking-wider mb-6">المعلومات الأساسية</h3>
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-gray-600">
                <FaUser className="text-moune-brown" />
                <span className="font-medium">الاسم الكامل</span>
              </div>
              <span className="font-bold text-gray-800">{user.fullName}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-gray-600">
                <FaEnvelope className="text-moune-brown" />
                <span className="font-medium">البريد الإلكتروني</span>
              </div>
              <span className="font-bold text-gray-800" dir="ltr">{user.email}</span>
            </div>
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4 text-gray-600">
                <FaPhone className="text-moune-brown" />
                <span className="font-medium">رقم الهاتف</span>
              </div>
              <span className="font-bold text-gray-800" dir="ltr">{user.phone}</span>
            </div>
          </div>
        </div>

        {/* قسم التعديل (Caption & Bio) */}
        <div className="p-8">
          <h3 className="text-sm font-bold text-moune-green uppercase tracking-wider mb-6 flex items-center gap-2">
            <FaPen size={12} /> المعلومات التعريفية
          </h3>
          <form className="space-y-5">
            <InputField 
              label="الوصف المختصر (يظهر تحت اسمك)" 
              value={caption} 
              onChange={(e) => setCaption(e.target.value)} 
            />
            <div>
              <label className="block text-sm font-bold text-gray-700 mb-2">النبذة (Bio)</label>
              <textarea 
                rows="4" 
                value={bio}
                onChange={(e) => setBio(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-gray-200 focus:outline-none focus:border-moune-green focus:ring-2 focus:ring-moune-green/20 transition-all bg-gray-50 focus:bg-white text-sm"
              ></textarea>
            </div>
            <div className="flex justify-end pt-2">
              <button type="button" className="bg-moune-green text-white px-8 py-2.5 rounded-lg font-bold hover:bg-green-800 transition">
                حفظ التعديلات
              </button>
            </div>
          </form>
        </div>

      </div>
    </div>
  );
};

export default GrandmaProfilePage;