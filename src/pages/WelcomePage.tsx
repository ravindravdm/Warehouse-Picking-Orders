import { useNavigate } from 'react-router-dom';

const WelcomePage = () => {
    const navigate = useNavigate();

    return (
        <div className="welcome-container">
            <h1>Welcome</h1>
            <button
                className="welcome-button"
                onClick={() => navigate('/picking-orders')}
            >
                Warehouse Picking Orders
            </button>
        </div>
    );
};

export default WelcomePage;
