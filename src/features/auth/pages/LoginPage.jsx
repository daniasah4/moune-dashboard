import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { FaEnvelope, FaLock } from 'react-icons/fa';
import logo from '../../../assets/logo.png';
import InputField from '../../../components/ui/InputField';

const LoginPage = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const navigate = useNavigate();

   const handleLogin = (e) => {
    e.preventDefault();
    
    if (email.includes('admin')) {
      localStorage.setItem('role', 'admin');
      navigate('/admin/dashboard');
    } else {
      localStorage.setItem('role', 'grandma');
      navigate('/grandma/dashboard');
    }
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-moune-bg p-4">
      
      <div className="w-full max-w-md bg-white rounded-3xl shadow-xl overflow-hidden border border-gray-100">
        
        <div className="bg-moune-beige/30 p-6 flex flex-col items-center border-b border-gray-100">
          <img src={logo} alt="مونة الجدات" className="w-30 h-15 object-contain mb-4" />
          {/* <h1 className="text-4xl font-bold text-moune-brown">نملية</h1> */}
          <p className="text-moune-brown/70 mt-2 text-sm">منصة تجمع أصالة الماضي مع سهولة الحاضر</p>
        </div>

        <div className="p-8">
          <h2 className="text-2xl font-bold text-gray-800 mb-6 text-center">تسجيل الدخول</h2>

          <form onSubmit={handleLogin} className="space-y-5">
            <InputField 
              label="البريد الإلكتروني"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="admin@moune.com أو grandma@moune.com"
              icon={<FaEnvelope />}
            />

            <InputField 
              label="كلمة المرور"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="••••••••"
              icon={<FaLock />}
            />

            <button 
              type="submit" 
              className="w-full bg-moune-green text-white py-3 rounded-xl font-bold hover:bg-green-800 transition-colors shadow-lg shadow-moune-green/30 mt-2"
            >
              دخول
            </button>
          </form>

         
        </div>

      </div>
    </div>
  );
};

export default LoginPage;