import { Link } from 'react-router-dom';
import { ShieldCheck, Car, DollarSign } from 'lucide-react';

const Landing = () => {
    return (
        <div className="w-full">
            {/* Hero Section */}
            <div className="relative w-full bg-white dark:bg-[#111118] overflow-hidden">
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8 py-12 lg:py-20">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                        <div className="flex flex-col gap-6 max-w-2xl">
                            <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-blue-50 dark:bg-blue-900/30 w-fit border border-blue-100 dark:border-blue-800">
                                <ShieldCheck className="text-primary h-4 w-4" />
                                <span className="text-xs font-semibold text-primary tracking-wide uppercase">Plataforma Verificada</span>
                            </div>
                            <h1 className="text-[#111118] dark:text-white text-4xl sm:text-5xl lg:text-6xl font-black leading-tight tracking-tight">
                                Venda seu carro direto para lojistas em <span className="text-primary">24h</span>
                            </h1>
                            <p className="text-slate-600 dark:text-slate-300 text-lg sm:text-xl font-normal leading-relaxed max-w-lg">
                                Sem intermediários desnecessários. Segurança total, mediação profissional e pagamento garantido na sua conta.
                            </p>

                            <div className="flex flex-col sm:flex-row gap-3 mt-4 w-full max-w-md">
                                <div className="relative flex-grow">
                                    <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                                        <Car className="h-5 w-5" />
                                    </div>
                                    <input
                                        className="block w-full pl-10 pr-3 py-3.5 border border-slate-200 rounded-lg bg-slate-50 dark:bg-slate-800 text-slate-900 dark:text-white placeholder-slate-500 focus:ring-2 focus:ring-primary focus:border-transparent sm:text-sm transition-all outline-none"
                                        placeholder="Digite a placa do seu carro"
                                        type="text"
                                    />
                                </div>
                                <Link to="/seller" className="flex-none flex items-center justify-center py-3.5 px-6 rounded-lg bg-primary hover:bg-primary-hover text-white font-bold shadow-lg shadow-blue-500/20 transition-all">
                                    Avaliar agora
                                </Link>
                            </div>

                            <div className="flex items-center gap-4 mt-4 text-sm text-slate-500 dark:text-slate-400">
                                <p>Mais de <span className="font-bold text-slate-900 dark:text-white">5.000</span> vendedores satisfeitos</p>
                            </div>
                        </div>

                        <div className="relative hidden lg:block h-full min-h-[500px] w-full">
                            <div className="absolute inset-0 bg-gradient-to-tr from-primary/10 to-transparent rounded-2xl"></div>
                            {/* Placeholder car image */}
                            <div className="absolute inset-4 rounded-xl overflow-hidden shadow-2xl bg-slate-100 dark:bg-slate-800">
                                <img
                                    src="https://images.unsplash.com/photo-1552519507-da3b142c6e3d?ixlib=rb-4.0.3&auto=format&fit=crop&w=800&q=80"
                                    alt="Blue sports car"
                                    className="w-full h-full object-cover"
                                />
                                <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent p-6 text-white">
                                    <div className="flex items-center justify-between">
                                        <div>
                                            <p className="text-xs font-medium opacity-80">Última venda</p>
                                            <p className="font-bold">Jeep Compass 2022</p>
                                        </div>
                                        <div className="bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-sm font-bold">
                                            Vendido em 4h
                                        </div>
                                    </div>
                                </div>
                            </div>

                            {/* Floating card */}
                            <div className="absolute -bottom-6 -left-6 bg-white dark:bg-slate-800 p-4 rounded-lg shadow-xl border border-slate-100 dark:border-slate-700 max-w-[200px]">
                                <div className="flex items-center gap-3 mb-2">
                                    <div className="w-10 h-10 rounded-full bg-green-100 dark:bg-green-900/30 flex items-center justify-center text-green-600 dark:text-green-400">
                                        <DollarSign className="h-6 w-6" />
                                    </div>
                                    <div>
                                        <p className="text-xs text-slate-500 dark:text-slate-400">Oferta Média</p>
                                        <p className="text-sm font-bold text-slate-900 dark:text-white">R$ 85.400</p>
                                    </div>
                                </div>
                                <div className="w-full bg-slate-100 dark:bg-slate-700 h-1.5 rounded-full overflow-hidden">
                                    <div className="bg-green-500 h-full w-[85%] rounded-full"></div>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default Landing;
