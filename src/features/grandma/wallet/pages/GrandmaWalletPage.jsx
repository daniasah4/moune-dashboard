import { useState } from 'react';
import DataTable from '../../../../components/ui/DataTable';
import StatCard from '../../../../components/ui/StatCard';
import { FaWallet, FaLock, FaMoneyBillWave } from 'react-icons/fa';

const GrandmaWalletPage = () => {
  // بيانات وهمية مؤقتة (تحاكي شكل الـ API)
  const walletData = {
    balance: '1250.50',
    heldBalance: '150.00',
    totalEarnings: '3400.00',
  };

  const mockTransactions = [
    { id: 1, orderId: 'ORD-105', type: 'RELEASE', amount: '67.50', date: '2026-11-28' },
    { id: 2, orderId: 'ORD-102', type: 'RELEASE', amount: '45.00', date: '2026-11-27' },
    { id: 3, orderId: 'ORD-098', type: 'RELEASE', amount: '120.00', date: '2026-11-25' },
  ];

  const columns = [
    { header: 'رقم الطلب', accessor: (row) => <span className="font-bold text-moune-green">{row.orderId}</span> },
    { 
      header: 'نوع الحركة', 
      accessor: (row) => {
        const typeMap = { RELEASE: 'تحويل أرباح', PAYMENT: 'دفع', HOLD: 'حجز' };
        return <span className="bg-green-100 text-green-700 px-3 py-1 rounded-full text-xs font-bold">{typeMap[row.type] || row.type}</span>;
      }
    },
    { header: 'المبلغ (ل.س)', accessor: (row) => <span className="font-bold text-moune-brown">{row.amount}</span> },
    { header: 'التاريخ', accessor: (row) => <span className="text-gray-500 text-sm">{row.date}</span> },
  ];

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-gray-800">محفظتي</h1>
        <p className="text-gray-500 mt-1">متابعة رصيدكِ وأرباحكِ من الطلبات المكتملة.</p>
      </div>

      {/* كروت الرصيد */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <StatCard 
          title="الرصيد المتاح" 
          value={`${walletData.balance} ل.س`} 
          icon={<FaWallet />} 
          bgColor="bg-moune-green" 
          textColor="text-white" 
        />
        <StatCard 
          title="الرصيد المحجوز" 
          value={`${walletData.heldBalance} ل.س`} 
          icon={<FaLock />} 
          bgColor="bg-moune-brown" 
          textColor="text-white" 
        />
        <StatCard 
          title="إجمالي الأرباح" 
          value={`${walletData.totalEarnings} ل.س`} 
          icon={<FaMoneyBillWave />} 
          bgColor="bg-moune-beige" 
          textColor="text-moune-brown" 
        />
      </div>

      {/* جدول الحركات */}
      <div>
        <h3 className="text-lg font-bold text-moune-green mb-4">سجل الحركات المالية</h3>
        <DataTable columns={columns} data={mockTransactions} itemsPerPage={5} />
      </div>
    </div>
  );
};

export default GrandmaWalletPage;