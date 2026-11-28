import { Routes, Route, Navigate } from 'react-router-dom';
import LoginPage from '../features/auth/pages/LoginPage';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import GrandmasPage from '../features/grandmas/pages/GrandmasPage';
import ProductsPage from '../features/products/pages/ProductsPage';
import BoxesPage from '../features/boxes/pages/BoxesPage';
import OrdersPage from '../features/orders/pages/OrdersPage';
import SubscriptionsPage from '../features/subscriptions/pages/SubscriptionsPage';

import GrandmaProductsPage from '../features/grandma/products/pages/GrandmaProductsPage';
import GrandmaBoxesPage from '../features/grandma/boxes/pages/GrandmaBoxesPage';
import GrandmaOrdersPage from '../features/grandma/orders/pages/GrandmaOrdersPage';
import GrandmaWalletPage from '../features/grandma/wallet/pages/GrandmaWalletPage';
import GrandmaProfilePage from '../features/grandma/profile/pages/GrandmaProfilePage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/login" element={<LoginPage />} />
      <Route path="/" element={<Navigate to="/login" replace />} />
      
      <Route path="/admin/dashboard" element={<DashboardPage />} />
      <Route path="/admin/grandmas" element={<GrandmasPage />} />
      <Route path="/admin/products" element={<ProductsPage />} />
      <Route path="/admin/boxes" element={<BoxesPage />} />
      <Route path="/admin/orders" element={<OrdersPage />} />
      <Route path="/admin/subscriptions" element={<SubscriptionsPage />} />

      {/* مسار الرئيسية للجدة مؤقتاً يروح على منتجاتي */}
      <Route path="/grandma/dashboard" element={<Navigate to="/grandma/products" replace />} />
      
      <Route path="/grandma/products" element={<GrandmaProductsPage />} />
      <Route path="/grandma/boxes" element={<GrandmaBoxesPage />} />
      <Route path="/grandma/orders" element={<GrandmaOrdersPage />} />
      <Route path="/grandma/wallet" element={<GrandmaWalletPage />} />
      <Route path="/grandma/profile" element={<GrandmaProfilePage />} />
    </Routes>
  );
};

export default AppRoutes;