import { Routes, Route, useNavigate } from 'react-router-dom';
import { useEffect } from 'react';
import { useMockData } from '../../context/MockContext';
import SellerDashboard from './Dashboard';
import RegisterWizard from './RegisterWizard';
import OffersView from './OffersView';

const SellerRoutes = () => {
    const { user, login } = useMockData();
    const navigate = useNavigate();

    // Simple auto-login for demo purposes if not logged in
    useEffect(() => {
        if (!user) {
            // In a real app, this would be a login screen.
            // For MVP, we'll simulate a login or show a "Start" screen.
            // login('seller', 'João Silva');
        }
    }, [user, login]);

    const HandleLogin = () => {
        login('seller', 'João Silva');
        navigate('/seller/dashboard');
    };

    if (!user || user.role !== 'seller') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
                <h2 className="text-2xl font-bold">Acesso ao Vendedor</h2>
                <button
                    onClick={HandleLogin}
                    className="bg-primary text-white px-6 py-3 rounded-lg font-bold hover:bg-primary-hover shadow-lg"
                >
                    Entrar como Proprietário (Demo)
                </button>
            </div>
        )
    }

    return (
        <Routes>
            <Route path="dashboard" element={<SellerDashboard />} />
            <Route path="register" element={<RegisterWizard />} />
            <Route path="offers/:carId" element={<OffersView />} />
            <Route path="*" element={<SellerDashboard />} /> {/* Default to dashboard */}
        </Routes>
    );
};

export default SellerRoutes;
