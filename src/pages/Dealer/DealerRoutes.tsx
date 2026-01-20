import { Routes, Route, useNavigate } from 'react-router-dom';

import { useMockData } from '../../context/MockContext';
import OpportunityFeed from './OpportunityFeed';
import DealerCarDetails from './DealerCarDetails';

const DealerRoutes = () => {
    const { user, login } = useMockData();
    const navigate = useNavigate();

    const HandleLogin = () => {
        login('dealer', 'AutoPrime Motors');
        navigate('/dealer/feed');
    };

    if (!user || user.role !== 'dealer') {
        return (
            <div className="flex flex-col items-center justify-center min-h-[60vh] gap-6">
                <h2 className="text-2xl font-bold">Acesso ao Lojista</h2>
                <button
                    onClick={HandleLogin}
                    className="bg-slate-900 text-white px-6 py-3 rounded-lg font-bold hover:bg-slate-800 shadow-lg"
                >
                    Acessar Painel Lojista (Demo)
                </button>
            </div>
        )
    }

    return (
        <Routes>
            <Route path="feed" element={<OpportunityFeed />} />
            <Route path="car/:carId" element={<DealerCarDetails />} />
            <Route path="*" element={<OpportunityFeed />} />
        </Routes>
    );
};

export default DealerRoutes;
