import { Users, Target, ShieldCheck } from 'lucide-react';

const About = () => {
    return (
        <div className="bg-white dark:bg-background-dark">
            {/* Hero */}
            <section className="relative py-24 px-4 overflow-hidden">
                <div className="max-w-[1280px] mx-auto text-center relative z-10">
                    <h1 className="text-5xl md:text-7xl font-black text-slate-900 dark:text-white mb-8 tracking-tighter">
                        Revolucionando o <br /><span className="text-primary">Repasse de Veículos</span>
                    </h1>
                    <p className="max-w-2xl mx-auto text-xl text-slate-600 dark:text-slate-400 leading-relaxed">
                        Nascemos para resolver a dor de cabeça de quem quer vender seu carro rápido e do lojista que busca estoque de qualidade com segurança.
                    </p>
                </div>
                <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[1000px] h-[500px] bg-primary/5 rounded-full blur-3xl -z-10"></div>
            </section>

            {/* Stats/Values */}
            <section className="py-20 px-4 border-y border-slate-100 dark:border-slate-800">
                <div className="max-w-6xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-12">
                    <div className="text-center">
                        <div className="w-16 h-16 bg-blue-50 dark:bg-blue-900/20 rounded-2xl flex items-center justify-center text-primary mx-auto mb-6">
                            <Target className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Missão</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Democratizar o acesso do vendedor final ao mercado de repasse, garantindo o melhor valor de mercado através da competição saudável entre lojistas.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-green-50 dark:bg-green-900/20 rounded-2xl flex items-center justify-center text-green-600 mx-auto mb-6">
                            <ShieldCheck className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Valores</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Segurança em primeiro lugar, transparência total nos dados do veículo e mediação profissional para evitar qualquer tipo de golpe.
                        </p>
                    </div>

                    <div className="text-center">
                        <div className="w-16 h-16 bg-purple-50 dark:bg-purple-900/20 rounded-2xl flex items-center justify-center text-purple-600 mx-auto mb-6">
                            <Users className="h-8 w-8" />
                        </div>
                        <h3 className="text-2xl font-bold mb-4">Comunidade</h3>
                        <p className="text-slate-500 text-sm leading-relaxed">
                            Criar uma rede de confiança entre proprietários e mais de 1.200 lojistas credenciados em todo o território nacional.
                        </p>
                    </div>
                </div>
            </section>

            {/* Team/Philosophy */}
            <section className="py-24 px-4 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-5xl mx-auto">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-center">
                        <div className="relative">
                            <div className="aspect-[4/5] rounded-3xl overflow-hidden bg-slate-200 shadow-2xl">
                                <img
                                    src="https://images.unsplash.com/photo-1560179707-f14e90ef3623?auto=format&fit=crop&w=800&q=80"
                                    alt="Modern Office"
                                    className="w-full h-full object-cover"
                                />
                            </div>
                            <div className="absolute -bottom-8 -right-8 bg-primary p-8 rounded-2xl shadow-xl text-white hidden md:block">
                                <p className="text-4xl font-black mb-1">5k+</p>
                                <p className="text-sm font-medium opacity-80 uppercase tracking-wider">Vendas Concluídas</p>
                            </div>
                        </div>
                        <div>
                            <h2 className="text-4xl font-bold text-slate-900 dark:text-white mb-8">Nossa História</h2>
                            <div className="space-y-6 text-slate-600 dark:text-slate-400 leading-relaxed">
                                <p>
                                    Começamos em 2022 percebendo que o mercado de compra e venda de carros era muitas vezes frustrante. Vendedores particulares sofriam com ofertas baixas de concessionárias, enquanto lojistas tinham dificuldade em encontrar estoque de qualidade direto da fonte.
                                </p>
                                <p>
                                    Criamos o **Repasse Seguro** com uma visão tecnológica: automatizar a vistoria, usar algoritmos para prevenir fraudes e mediar o pagamento para que ninguém corra riscos.
                                </p>
                                <p>
                                    Hoje somos referência em segurança no setor C2B, focados em fazer o melhor negócio para quem vende e quem compra.
                                </p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default About;
