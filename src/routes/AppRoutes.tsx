import { Routes, Route } from 'react-router-dom';
import WelcomePage from '../pages/WelcomePage';
import MainLayout from '../components/layout/main-layout/MainLayout';
import OrdersPage from '../pages/OrdersPage/OrdersPage';

const AppRoutes = () => {
    return (
        <Routes>
            <Route path="/" element={<WelcomePage />} />
            <Route element={<MainLayout />}>
                <Route path="/picking-orders" element={<OrdersPage />} />
            </Route>
        </Routes>
    );
};

export default AppRoutes;
