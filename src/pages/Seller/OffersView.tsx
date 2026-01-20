import { useParams, Link } from 'react-router-dom';
import { useMockData } from '../../context/MockContext';
import { ArrowLeft, MessageCircle, Check } from 'lucide-react';

const OffersView = () => {
    const { carId } = useParams();
    const { cars, getCarOffers, acceptOffer } = useMockData();
    const car = cars.find(c => c.id === carId);
    const offers = getCarOffers(carId || '');

    if (!car) return <div>Carro não encontrado</div>;

    return (
        <div className="max-w-4xl mx-auto px-4 py-8">
            <Link to="/seller/dashboard" className="flex items-center gap-2 text-slate-500 hover:text-primary mb-6">
                <ArrowLeft className="h-4 w-4" /> Voltar para Dashboard
            </Link>

            <div className="bg-white dark:bg-slate-800 rounded-xl p-6 border border-slate-200 dark:border-slate-700 shadow-sm mb-8 flex flex-col md:flex-row gap-6">
                <img src={car.photos[0]} alt={car.model} className="w-full md:w-48 h-32 object-cover rounded-lg" />
                <div>
                    <h1 className="text-2xl font-bold text-slate-900 dark:text-white">{car.model}</h1>
                    <div className="flex gap-4 mt-2 text-slate-500 text-sm">
                        <span>{car.year}</span>
                        <span>{car.plate}</span>
                        <span>{car.km.toLocaleString()} km</span>
                    </div>
                    <div className="mt-4">
                        <span className="text-xs text-slate-500 uppercase tracking-wider font-bold">Preço Desejado</span>
                        <p className="text-xl font-bold text-primary">R$ {car.price.toLocaleString()}</p>
                    </div>
                </div>
            </div>

            <h2 className="text-xl font-bold mb-4 flex items-center gap-2">
                Propostas Recebidas
                <span className="bg-slate-100 dark:bg-slate-700 text-sm px-2 py-0.5 rounded-full">{offers.length}</span>
            </h2>

            {offers.length === 0 ? (
                <div className="text-center py-12 bg-slate-50 dark:bg-slate-800/50 rounded-xl border border-dashed border-slate-300 dark:border-slate-700">
                    <p className="text-slate-500">Nenhuma proposta recebida ainda. Aguarde a avaliação dos lojistas.</p>
                </div>
            ) : (
                <div className="space-y-4">
                    {offers.map(offer => (
                        <div key={offer.id} className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-sm flex flex-col md:flex-row justify-between items-center gap-4">
                            <div className="flex items-center gap-4">
                                <div className="w-12 h-12 bg-blue-100 rounded-full flex items-center justify-center text-primary font-bold text-lg">
                                    {offer.dealerName.charAt(0)}
                                </div>
                                <div>
                                    <h3 className="font-bold text-slate-900 dark:text-white">{offer.dealerName}</h3>
                                    <p className="text-xs text-slate-400">Oferta realizada em {new Date(offer.createdAt).toLocaleDateString()}</p>
                                </div>
                            </div>

                            <div className="text-center md:text-right">
                                <p className="text-xs text-slate-500">Valor da Oferta</p>
                                <p className="text-2xl font-black text-green-600 dark:text-green-400">R$ {offer.amount.toLocaleString()}</p>
                            </div>

                            <div className="flex gap-3 w-full md:w-auto">
                                {offer.status === 'accepted' ? (
                                    <div className="w-full md:w-auto bg-green-100 text-green-800 px-6 py-3 rounded-lg font-bold flex items-center gap-2 justify-center">
                                        <Check className="h-5 w-5" /> Proposta Aceita
                                    </div>
                                ) : (
                                    <>
                                        <Link
                                            to={`/chat/${offer.id}`}
                                            className="flex-1 md:flex-none flex items-center justify-center gap-2 border border-slate-300 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-700 px-4 py-2 rounded-lg font-bold transition-colors"
                                        >
                                            <MessageCircle className="h-4 w-4" /> Chat
                                        </Link>
                                        <button
                                            onClick={() => {
                                                if (window.confirm('Aceitar essa oferta e prosseguir para pagamento?')) {
                                                    acceptOffer(offer.id);
                                                    // In a real app we'd redirect to checkout here, but we will handle that in the Chat flow as per requirements
                                                }
                                            }}
                                            className="flex-1 md:flex-none flex items-center justify-center gap-2 bg-green-600 hover:bg-green-700 text-white px-6 py-2 rounded-lg font-bold transition-colors shadow-sm"
                                        >
                                            <Check className="h-4 w-4" /> Aceitar
                                        </button>
                                    </>
                                )}
                            </div>
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
};

export default OffersView;
