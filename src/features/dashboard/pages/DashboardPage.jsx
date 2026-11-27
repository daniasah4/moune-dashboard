import { FaShoppingCart, FaSyncAlt, FaUserFriends, FaStar } from 'react-icons/fa';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, ResponsiveContainer } from 'recharts';
import StatCard from '../../../components/ui/StatCard';

const DashboardPage = () => {
  const chartData = [
    { name: 'السبت', orders: 15 },
    { name: 'الأحد', orders: 22 },
    { name: 'الاثنين', orders: 18 },
    { name: 'الثلاثاء', orders: 30 },
    { name: 'الأربعاء', orders: 25 },
    { name: 'الخميس', orders: 40 },
    { name: 'الجمعة', orders: 35 },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">نظرة عامة</h1>
        <p className="text-gray-500 mt-1">مرحباً بك مجدداً، إليك ملخص اليوم.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatCard title="إجمالي الطلبات" value="1,248" icon={<FaShoppingCart />} bgColor="bg-moune-green" textColor="text-white" />
        <StatCard title="الاشتراكات النشطة" value="342" icon={<FaSyncAlt />} bgColor="bg-moune-brown" textColor="text-white" />
        <StatCard title="عدد الجدات" value="56" icon={<FaUserFriends />} bgColor="bg-moune-beige" textColor="text-moune-brown" />
        <StatCard title="جدة الشهر" value="أم أحمد" icon={<FaStar />} bgColor="bg-[#6a7c54]" textColor="text-white" />
      </div>

      <div className="bg-white p-6 rounded-xl shadow-sm border border-gray-100">
        <h3 className="text-lg font-bold text-moune-green mb-6">إحصائيات الطلبات (آخر أسبوع)</h3>
        <div className="h-80 w-full" dir="ltr">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={chartData} margin={{ top: 10, right: 10, left: -20, bottom: 0 }}>
              <CartesianGrid strokeDasharray="3 3" vertical={false} stroke="#f0f0f0" />
              <XAxis dataKey="name" axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
              <YAxis axisLine={false} tickLine={false} tick={{ fill: '#6b7280', fontSize: 12 }} />
              <Tooltip cursor={{ fill: '#f4ede4' }} contentStyle={{ borderRadius: '8px', border: 'none', boxShadow: '0 4px 6px -1px rgb(0 0 0 / 0.1)' }} />
              <Bar dataKey="orders" fill="#5c6e48" radius={[4, 4, 0, 0]} barSize={40} />
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
    </div>
  );
};

export default DashboardPage;