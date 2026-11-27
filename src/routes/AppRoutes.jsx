import { Routes, Route, Navigate } from 'react-router-dom';
import DashboardPage from '../features/dashboard/pages/DashboardPage';
import GrandmasPage from '../features/grandmas/pages/GrandmasPage';
import ProductsPage from '../features/products/pages/ProductsPage';
import BoxesPage from '../features/boxes/pages/BoxesPage';
import OrdersPage from '../features/orders/pages/OrdersPage';
import SubscriptionsPage from '../features/subscriptions/pages/SubscriptionsPage';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Navigate to="/admin/dashboard" replace />} />
      <Route path="/admin/dashboard" element={<DashboardPage />} />
      <Route path="/admin/grandmas" element={<GrandmasPage />} />
      <Route path="/admin/products" element={<ProductsPage />} />
      <Route path="/admin/boxes" element={<BoxesPage />} />
      <Route path="/admin/orders" element={<OrdersPage />} />
      <Route path="/admin/subscriptions" element={<SubscriptionsPage />} />
    </Routes>
  );
};

export default AppRoutes;