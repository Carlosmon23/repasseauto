import { Link } from 'react-router-dom';
import { useMockData } from '../../context/MockContext';
import { Filter, Search, MapPin, Gauge } from 'lucide-react';

const OpportunityFeed = () => {
    const { cars } = useMockData();
    const activeCars = cars.filter(c => c.status === 'active' || c.status === 'pending_evaluation');

    return (
        <div className="max-w-7xl mx-auto px-4 py-8">
            {/* Header & Filters */}
            <div className="flex flex-col md:flex-row justify-between items-end md:items-center gap-4 mb-8">
                <div>
                    <h1 className="text-3xl font-bold text-slate-900 dark:text-white">Oportunidades Recentes</h1>
                    <p className="text-slate-500 text-sm">Carros verificados e prontos para negociação</p>
                </div>

                <div className="flex gap-2 w-full md:w-auto">
                    <div className="relative flex-grow md:flex-grow-0 md:w-64">
                        <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-slate-400" />
                        <input
                            type="text"
                            placeholder="Buscar por modelo..."
                            className="w-full pl-9 pr-4 py-2 rounded-lg border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-sm"
                        />
                    </div>
                    <button className="flex items-center gap-2 px-4 py-2 bg-white dark:bg-slate-800 border border-slate-200 dark:border-slate-700 rounded-lg text-sm font-bold text-slate-700 dark:text-slate-300 hover:bg-slate-50 dark:hover:bg-slate-700">
                        <Filter className="h-4 w-4" /> Filtros
                    </button>
                </div>
            </div>

            {/* Grid */}
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                {activeCars.map(car => (
                    <Link to={`/dealer/car/${car.id}`} key={car.id} className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 overflow-hidden hover:translate-y-[-4px] hover:shadow-xl transition-all duration-300 group">
                        <div className="h-48 relative overflow-hidden">
                            <img src={car.photos[0]} alt={car.model} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                            <div className="absolute bottom-2 left-2 bg-black/60 backdrop-blur-sm text-white text-xs px-2 py-1 rounded">
                                {car.year}
                            </div>
                        </div>
                        <div className="p-4">
                            <h3 className="font-bold text-slate-900 dark:text-white mb-1 truncate">{car.model}</h3>
                            <div className="flex items-center gap-4 text-xs text-slate-500 mb-4">
                                <div className="flex items-center gap-1">
                                    <Gauge className="h-3 w-3" />
                                    {car.km.toLocaleString()} km
                                </div>
                                <div className="flex items-center gap-1">
                                    <MapPin className="h-3 w-3" />
                                    SP
                                </div>
                            </div>

                            <div className="flex items-center justify-between mt-2">
                                <div className="text-xs text-slate-400">Lance sugerido</div>
                                <div className="text-lg font-bold text-primary">R$ {car.price.toLocaleString()}</div>
                            </div>
                        </div>
                    </Link>
                ))}
            </div>
        </div>
    );
};

export default OpportunityFeed;
