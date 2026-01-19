import { Outlet } from 'react-router-dom';
import './MainLayout.css';

const MainLayout = () => {
    return (
        <div className="app-layout">
            <main className="app-content">
                <Outlet />
            </main>
        </div>
    );
};

export default MainLayout;
