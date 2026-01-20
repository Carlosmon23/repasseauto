import { useParams, useNavigate } from 'react-router-dom';
import { useState } from 'react';
import { useMockData } from '../../context/MockContext';
import { ChevronLeft, CheckCircle, AlertTriangle, DollarSign, Calendar, Gauge, ShieldCheck } from 'lucide-react';

const DealerCarDetails = () => {
    const { carId } = useParams();
    const navigate = useNavigate();
    const { cars, addOffer } = useMockData();
    const car = cars.find(c => c.id === carId);

    const [bidAmount, setBidAmount] = useState(car ? car.price : 0);
    const [submitting, setSubmitting] = useState(false);

    if (!car) return <div>Carro não encontrado</div>;

    const handleBid = () => {
        setSubmitting(true);
        setTimeout(() => {
            addOffer(car.id, bidAmount);
            alert('Proposta enviada com sucesso! O proprietário será notificado.');
            navigate('/dealer/feed');
        }, 1000);
    };

    return (
        <div className="max-w-6xl mx-auto px-4 py-8">
            <button onClick={() => navigate(-1)} className="flex items-center gap-2 text-slate-500 hover:text-primary mb-6">
                <ChevronLeft className="h-4 w-4" /> Voltar
            </button>

            <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Left Col: Photos */}
                <div className="space-y-4">
                    <div className="aspect-video bg-slate-100 rounded-xl overflow-hidden">
                        <img src={car.photos[0]} alt={car.model} className="w-full h-full object-cover" />
                    </div>
                    <div className="grid grid-cols-4 gap-2">
                        {car.photos.map((p, i) => (
                            <div key={i} className="aspect-square bg-slate-100 rounded-lg overflow-hidden cursor-pointer border-2 border-transparent hover:border-primary">
                                <img src={p} alt="" className="w-full h-full object-cover" />
                            </div>
                        ))}
                        {/* Placeholders if few photos */}
                        {Array.from({ length: Math.max(0, 4 - car.photos.length) }).map((_, i) => (
                            <div key={`p-${i}`} className="aspect-square bg-slate-50 rounded-lg"></div>
                        ))}
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h3 className="font-bold mb-4 flex items-center gap-2">
                            <AlertTriangle className="h-5 w-5 text-yellow-500" />
                            Avarias Declaradas
                        </h3>
                        {car.checklist.length > 0 ? (
                            <ul className="space-y-2">
                                {car.checklist.map((item, i) => (
                                    <li key={i} className="flex items-center gap-2 text-slate-700 dark:text-slate-300">
                                        <span className="w-1.5 h-1.5 rounded-full bg-red-500"></span>
                                        {item}
                                    </li>
                                ))}
                            </ul>
                        ) : (
                            <p className="text-green-600 flex items-center gap-2">
                                <CheckCircle className="h-4 w-4" /> Nenhuma avaria declarada
                            </p>
                        )}
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                        <h3 className="font-bold mb-4 flex items-center gap-2 text-primary">
                            <ShieldCheck className="h-5 w-5" />
                            Checklist de Inspeção
                        </h3>
                        <div className="grid grid-cols-2 gap-y-4">
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Pneus - Bom estado (70%)</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Estepe - Completo</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Doc - OK / IPVA Pago</span>
                            </div>
                            <div className="flex items-center gap-2 text-sm">
                                <CheckCircle className="h-4 w-4 text-green-500" />
                                <span>Manual/C. Reserva - Sim</span>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Right Col: Info & Bid */}
                <div className="space-y-6">
                    <div>
                        <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-2">{car.model}</h1>
                        <div className="flex gap-4 text-slate-500">
                            <span className="flex items-center gap-1"><Calendar className="h-4 w-4" /> {car.year}</span>
                            <span className="flex items-center gap-1"><Gauge className="h-4 w-4" /> {car.km.toLocaleString()} km</span>
                            <span className="bg-slate-100 dark:bg-slate-700 px-2 rounded font-mono text-xs flex items-center">{car.plate}</span>
                        </div>
                    </div>

                    <div className="bg-blue-50 dark:bg-blue-900/20 p-6 rounded-xl border border-blue-100 dark:border-blue-800">
                        <p className="text-sm text-blue-800 dark:text-blue-300 mb-1">Preço Sugerido</p>
                        <p className="text-3xl font-black text-primary">R$ {car.price.toLocaleString()}</p>
                    </div>

                    <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl">
                        <h3 className="font-bold text-lg mb-4">Fazer uma Oferta</h3>

                        <div className="mb-6">
                            <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Sua Proposta (R$)</label>
                            <div className="relative">
                                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 font-bold">R$</span>
                                <input
                                    type="number"
                                    value={bidAmount}
                                    onChange={e => setBidAmount(Number(e.target.value))}
                                    className="w-full pl-12 pr-4 py-4 rounded-xl border border-slate-300 dark:border-slate-600 dark:bg-slate-700 text-xl font-bold"
                                />
                            </div>
                            <p className="text-xs text-slate-500 mt-2">
                                Ao enviar uma oferta, você concorda com os termos de compra garantida.
                            </p>
                        </div>

                        <button
                            onClick={handleBid}
                            disabled={submitting}
                            className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-4 rounded-xl shadow-lg shadow-green-600/20 transition-all active:scale-[0.98] flex items-center justify-center gap-2"
                        >
                            {submitting ? 'Enviando...' : (
                                <>
                                    <DollarSign className="h-5 w-5" /> Enviar Proposta Agora
                                </>
                            )}
                        </button>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default DealerCarDetails;
