import { useParams, Link } from 'react-router-dom';
import { useState } from 'react';
import { useMockData } from '../../context/MockContext';
import { CheckCircle, Lock, Smartphone, MapPin, Copy } from 'lucide-react';

const CheckoutView = () => {
    const { offerId } = useParams();
    const { offers, cars } = useMockData();
    const offer = offers.find(o => o.id === offerId);
    const car = cars.find(c => c.id === offer?.carId);

    const [paymentStatus, setPaymentStatus] = useState<'pending' | 'processing' | 'success'>('pending');

    if (!offer || !car) return <div>Dados não encontrados</div>;

    const handlePayment = () => {
        setPaymentStatus('processing');
        setTimeout(() => {
            setPaymentStatus('success');
        }, 2000);
    };

    if (paymentStatus === 'success') {
        return (
            <div className="max-w-2xl mx-auto px-4 py-12 text-center">
                <div className="bg-green-100 w-24 h-24 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle className="h-12 w-12 text-green-600" />
                </div>
                <h1 className="text-3xl font-black text-slate-900 dark:text-white mb-4">Negócio Confirmado!</h1>
                <p className="text-lg text-slate-600 mb-8">
                    O pagamento da taxa de sucesso foi aprovado. Os dados de contato foram liberados para ambas as partes.
                </p>

                <div className="bg-white dark:bg-slate-800 rounded-xl border border-slate-200 dark:border-slate-700 shadow-xl overflow-hidden text-left">
                    <div className="bg-slate-50 dark:bg-slate-900 p-4 border-b border-slate-200 dark:border-slate-700">
                        <h3 className="font-bold text-lg">Dados de Contato</h3>
                    </div>

                    <div className="p-6 space-y-6">
                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold mb-2">Comprador (Lojista)</p>
                            <div className="flex items-center gap-4">
                                <div className="bg-slate-100 p-3 rounded-lg"><Smartphone className="h-6 w-6 text-slate-700" /></div>
                                <div>
                                    <p className="font-bold text-lg">{offer.dealerName}</p>
                                    <p className="text-slate-600">(11) 99876-5432</p>
                                </div>
                                <button className="ml-auto text-primary hover:bg-blue-50 p-2 rounded"><Copy className="h-5 w-5" /></button>
                            </div>
                        </div>

                        <hr className="border-slate-100" />

                        <div>
                            <p className="text-xs text-slate-500 uppercase font-bold mb-2">Local de Retirada</p>
                            <div className="flex items-center gap-4">
                                <div className="bg-slate-100 p-3 rounded-lg"><MapPin className="h-6 w-6 text-slate-700" /></div>
                                <div>
                                    <p className="font-bold text-lg">Jardins, São Paulo - SP</p>
                                    <p className="text-slate-600">Rua Augusta, 1234 - Apto 55</p>
                                </div>
                                <button className="ml-auto text-primary hover:bg-blue-50 p-2 rounded"><Copy className="h-5 w-5" /></button>
                            </div>
                        </div>
                    </div>

                    <div className="bg-green-50 p-4 text-center">
                        <p className="text-green-800 text-sm font-medium">Link do WhatsApp enviado para seu celular!</p>
                    </div>
                </div>

                <Link to="/" className="inline-block mt-8 text-primary font-bold hover:underline">Voltar ao Início</Link>
            </div>
        );
    }

    return (
        <div className="max-w-4xl mx-auto px-4 py-12">
            <div className="text-center mb-12">
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white mb-2">Confirmar Negociação</h1>
                <p className="text-slate-500">Para liberar o contato, realize o pagamento da taxa de serviço.</p>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                {/* Order Summary */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700">
                    <h3 className="font-bold text-lg mb-4">Resumo do Veículo</h3>
                    <div className="flex gap-4 mb-4">
                        <img src={car.photos[0]} className="w-20 h-20 rounded-lg object-cover" />
                        <div>
                            <p className="font-bold">{car.model}</p>
                            <p className="text-sm text-slate-500">{car.year} • {car.plate}</p>
                        </div>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100">
                        <span className="text-slate-500">Valor Acordado</span>
                        <span className="font-bold">R$ {offer.amount.toLocaleString()}</span>
                    </div>
                    <div className="flex justify-between py-2 border-t border-slate-100 text-primary font-bold">
                        <span>Taxa de Serviço</span>
                        <span>R$ 299,00</span>
                    </div>
                </div>

                {/* Payment Mock */}
                <div className="bg-white dark:bg-slate-800 p-6 rounded-xl border border-slate-200 dark:border-slate-700 shadow-lg relative overflow-hidden">
                    {paymentStatus === 'processing' && (
                        <div className="absolute inset-0 bg-white/80 dark:bg-slate-900/80 backdrop-blur-sm z-10 flex flex-col items-center justify-center">
                            <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-primary mb-4"></div>
                            <p className="font-bold animate-pulse">Processando Pagamento...</p>
                        </div>
                    )}

                    <h3 className="font-bold text-lg mb-6 flex items-center gap-2">
                        <Lock className="h-5 w-5 text-green-500" />
                        Pagamento Seguro
                    </h3>

                    <div className="space-y-4 mb-6">
                        <div className="p-3 border rounded-lg border-primary bg-blue-50 dark:bg-blue-900/20 flex justify-between items-center cursor-pointer">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full border-4 border-primary"></div>
                                <span className="font-medium">PIX</span>
                            </div>
                            <span className="bg-green-100 text-green-700 text-xs px-2 py-1 rounded">Aprovação Imediata</span>
                        </div>
                        <div className="p-3 border rounded-lg border-slate-200 dark:border-slate-700 opacity-50 cursor-not-allowed">
                            <div className="flex items-center gap-3">
                                <div className="w-4 h-4 rounded-full border border-slate-400"></div>
                                <span className="font-medium">Cartão de Crédito</span>
                            </div>
                        </div>
                    </div>

                    <div className="bg-slate-100 dark:bg-slate-900 p-4 rounded-lg mb-6 text-center">
                        <p className="text-xs text-slate-500 mb-2">QR Code para Pagamento</p>
                        <div className="w-32 h-32 bg-white mx-auto rounded-lg mb-2 flex items-center justify-center border border-slate-200">
                            {/* Mock QR */}
                            <div className="w-24 h-24 bg-slate-900 pattern-grid-lg opacity-80"></div>
                        </div>
                        <p className="text-xs font-mono bg-white px-2 py-1 rounded border border-slate-200 truncate">
                            00020126360014BR.GOV.BCB.PIX0114+551199999999520400005303986540510.005802BR5913RepasseSeguro
                        </p>
                    </div>

                    <button
                        onClick={handlePayment}
                        className="w-full bg-green-600 hover:bg-green-700 text-white font-bold py-3 rounded-lg shadow-lg shadow-green-600/20 active:scale-95 transition-all"
                    >
                        Simular Pagamento Aprovado
                    </button>
                </div>
            </div>
        </div>
    );
};

export default CheckoutView;
