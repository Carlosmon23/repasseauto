import { Link } from 'react-router-dom';
import { useMockData } from '../../context/MockContext';
import { Plus, Car as CarIcon, AlertCircle } from 'lucide-react';

const SellerDashboard = () => {
    const { cars, user, getCarOffers } = useMockData();

    const myCars = cars.filter(c => c.ownerId === user?.id);

    return (
        <div className="max-w-5xl mx-auto px-4 py-8">
            <div className="flex justify-between items-center mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Meus Anúncios</h1>
                    <p className="text-slate-500 dark:text-slate-400">Gerencie seus veículos e veja propostas</p>
                </div>
                <Link
                    to="/seller/register"
                    className="flex items-center gap-2 bg-primary hover:bg-primary-hover text-white px-4 py-2 rounded-lg font-bold transition-colors shadow-sm"
                >
                    <Plus className="h-5 w-5" />
                    Anunciar Carro
                </Link>
            </div>

            {myCars.length === 0 ? (
                <div className="text-center py-20 bg-white dark:bg-slate-800 rounded-2xl border border-slate-200 dark:border-slate-700">
                    <div className="w-16 h-16 bg-slate-100 dark:bg-slate-700 rounded-full flex items-center justify-center mx-auto mb-4 text-slate-400">
                        <CarIcon className="h-8 w-8" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">Nenhum carro anunciado</h3>
                    <p className="text-slate-500 dark:text-slate-400 mb-6">Comece a vender agora mesmo em poucos passos.</p>
                    <Link
                        to="/seller/register"
                        className="text-primary font-bold hover:underline"
                    >
                        Cadastrar meu primeiro carro
                    </Link>
                </div>
            ) : (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {myCars.map(car => {
                        const offerCount = getCarOffers(car.id).length;
                        return (
                            <div key={car.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:shadow-lg transition-shadow">
                                <div className="h-48 bg-slate-200 relative">
                                    <img src={car.photos[0]} alt={car.model} className="w-full h-full object-cover" />
                                    <div className="absolute top-2 right-2">
                                        <span className={`px-2 py-1 rounded-full text-xs font-bold ${car.status === 'active' ? 'bg-green-100 text-green-700' :
                                            car.status === 'sold' ? 'bg-blue-100 text-blue-700' : 'bg-yellow-100 text-yellow-700'
                                            }`}>
                                            {car.status === 'active' ? 'Ativo' : car.status === 'sold' ? 'Vendido' : 'Em Análise'}
                                        </span>
                                    </div>
                                </div>
                                <div className="p-4">
                                    <h3 className="font-bold text-lg text-slate-900 dark:text-white truncate">{car.model}</h3>
                                    <div className="flex justify-between items-center mt-2 text-sm text-slate-500 dark:text-slate-400">
                                        <span>{car.year}</span>
                                        <span>{car.km.toLocaleString()} km</span>
                                    </div>
                                    <div className="mt-4 pt-4 border-t border-slate-100 dark:border-slate-700 flex justify-between items-center">
                                        <div>
                                            <p className="text-xs text-slate-500">Ofertas</p>
                                            <p className="font-bold text-slate-900 dark:text-white flex items-center gap-1">
                                                {offerCount}
                                                {offerCount > 0 && <AlertCircle className="h-3 w-3 text-primary" />}
                                            </p>
                                        </div>
                                        <Link to={`/seller/offers/${car.id}`} className="text-sm font-bold text-primary hover:text-primary-hover">
                                            Ver detalhes
                                        </Link>
                                    </div>
                                </div>
                            </div>
                        )
                    })}
                </div>
            )}
        </div>
    );
};

export default SellerDashboard;
