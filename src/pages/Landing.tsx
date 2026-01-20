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

            {/* Stats Section */}
            <section className="py-12 bg-white dark:bg-slate-900 border-y border-slate-100 dark:border-slate-800">
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
                        <div className="text-center">
                            <p className="text-3xl font-black text-primary tracking-tight">R$ 1.2B+</p>
                            <p className="text-sm text-slate-500 font-medium">Transacionados</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-black text-primary tracking-tight">1.500+</p>
                            <p className="text-sm text-slate-500 font-medium">Lojistas Ativos</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-black text-primary tracking-tight">24h</p>
                            <p className="text-sm text-slate-500 font-medium">Venda em média</p>
                        </div>
                        <div className="text-center">
                            <p className="text-3xl font-black text-primary tracking-tight">98%</p>
                            <p className="text-sm text-slate-500 font-medium">Satisfação</p>
                        </div>
                    </div>
                </div>
            </section>

            {/* Features (Mini How it Works) */}
            <section className="py-20 bg-slate-50 dark:bg-background-dark/50">
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="text-center max-w-3xl mx-auto mb-16">
                        <h2 className="text-3xl font-black mb-4">A maneira mais inteligente de vender seu carro</h2>
                        <p className="text-slate-500">Eliminamos as incertezas e o tempo perdido no processo de venda.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                            <div className="w-12 h-12 bg-blue-100 dark:bg-blue-900/40 rounded-xl flex items-center justify-center text-primary mb-6">
                                <Car className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Vistoria Express</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">Avaliação rápida e precisa baseada em dados reais de mercado.</p>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                            <div className="w-12 h-12 bg-green-100 dark:bg-green-900/40 rounded-xl flex items-center justify-center text-green-600 mb-6">
                                <ShieldCheck className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Segurança Total</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">Pagamento seguro e mediação ativa contra qualquer tentativa de bypass.</p>
                        </div>
                        <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-sm border border-slate-100 dark:border-slate-700">
                            <div className="w-12 h-12 bg-purple-100 dark:bg-purple-900/40 rounded-xl flex items-center justify-center text-purple-600 mb-6">
                                <DollarSign className="h-6 w-6" />
                            </div>
                            <h3 className="text-xl font-bold mb-3">Ofertas Reais</h3>
                            <p className="text-slate-500 text-sm leading-relaxed">Conexão direta com uma base de mais de 1.500 lojistas qualificados.</p>
                        </div>
                    </div>

                    <div className="mt-16 text-center">
                        <Link to="/how-it-works" className="text-primary font-bold hover:underline">Ver detalhes de como funciona &rarr;</Link>
                    </div>
                </div>
            </section>

            {/* Dual CTA */}
            <section className="py-20 bg-white dark:bg-background-dark">
                <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                        <div className="bg-slate-900 text-white p-12 rounded-3xl relative overflow-hidden group">
                            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl -translate-y-1/2 translate-x-1/2"></div>
                            <h3 className="text-3xl font-black mb-4 relative z-10">Sou Proprietário</h3>
                            <p className="text-slate-400 mb-8 relative z-10">Venda seu carro rápido, pelo melhor valor e com segurança garantida.</p>
                            <Link to="/seller" className="bg-primary hover:bg-primary-hover px-8 py-4 rounded-xl font-bold inline-block transition-all relative z-10">
                                Começar agora
                            </Link>
                        </div>
                        <div className="bg-slate-50 dark:bg-slate-800 p-12 rounded-3xl group border border-slate-100 dark:border-slate-700">
                            <h3 className="text-3xl font-black mb-4">Sou Lojista</h3>
                            <p className="text-slate-500 mb-8">Abasteça seu estoque com veículos verificados e direto da fonte.</p>
                            <Link to="/dealer" className="bg-white dark:bg-slate-700 border border-slate-200 dark:border-slate-600 hover:bg-slate-50 dark:hover:bg-slate-600 px-8 py-4 rounded-xl font-bold inline-block transition-all">
                                Buscar Oportunidades
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default Landing;
