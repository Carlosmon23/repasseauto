import { Link } from 'react-router-dom';
import { Edit3, Camera, Gavel, ShieldCheck, ArrowRight, MousePointer2, Shield, Globe, Clock } from 'lucide-react';

const HowItWorks = () => {
    const steps = [
        {
            title: 'Cadastro do Veículo',
            desc: 'Informe a placa e os dados básicos em menos de 2 minutos. Nosso sistema puxa a ficha técnica oficial.',
            icon: Edit3,
            color: 'bg-blue-600',
        },
        {
            title: 'Vistoria Digital',
            desc: 'Siga nosso guia passo a passo de fotos para registrar cada detalhe do seu carro com transparência.',
            icon: Camera,
            color: 'bg-indigo-600',
        },
        {
            title: 'Receba Propostas',
            desc: 'Sua oferta é enviada para nossa base de +1.500 lojistas. Você escolhe a melhor oferta para você.',
            icon: Gavel,
            color: 'bg-violet-600',
        },
        {
            title: 'Venda Concluída',
            desc: 'O pagamento é mediado pela plataforma. O dinheiro cai na conta e a entrega é feita com segurança.',
            icon: ShieldCheck,
            color: 'bg-emerald-600',
        },
    ];

    return (
        <div className="bg-white dark:bg-background-dark min-h-screen">
            {/* Full Screen Image Hero */}
            <section className="relative h-[85vh] w-full flex items-center justify-center overflow-hidden">
                {/* Image Background */}
                <div className="absolute inset-0 z-0">
                    <img
                        src="/images/how-it-works-hero.png"
                        alt="Car driving on coastal road"
                        className="w-full h-full object-cover"
                    />
                    {/* Deeper, more sophisticated overlay */}
                    <div className="absolute inset-0 bg-gradient-to-tr from-slate-950 via-slate-900/40 to-transparent"></div>
                    <div className="absolute inset-0 bg-black/30"></div>
                </div>

                <div className="max-w-[1280px] mx-auto px-6 w-full relative z-10">
                    <div className="max-w-3xl">
                        <div className="inline-flex items-center gap-3 px-4 py-1.5 rounded-full bg-white/10 backdrop-blur-md border border-white/20 text-white/90 mb-6 animate-fade-in">
                            <span className="w-1.5 h-1.5 rounded-full bg-primary shadow-[0_0_10px_#3b82f6]"></span>
                            <span className="text-[10px] font-bold uppercase tracking-[0.3em]">O Futuro do Repasse</span>
                        </div>
                        <h1 className="text-4xl sm:text-5xl lg:text-7xl font-black text-white mb-6 leading-[1.05] tracking-tighter">
                            A tecnologia que <br /> <span className="text-white">simplifica</span> sua venda.
                        </h1>
                        <p className="text-base sm:text-lg lg:text-xl text-slate-300/90 mb-10 max-w-xl leading-relaxed font-light">
                            Construímos uma ponte digital segura entre proprietários exigentes e lojistas profissionais.
                            <span className="block mt-2 font-medium text-white/80 italic">Sem burocracia, sem riscos, com máxima agilidade.</span>
                        </p>
                        <div className="flex flex-col sm:flex-row gap-4">
                            <Link to="/seller/register" className="bg-primary hover:bg-primary-hover text-white px-12 py-5 rounded-full font-black text-lg transition-all hover:scale-[1.02] active:scale-[0.98] flex items-center justify-center gap-3 shadow-[0_20px_40px_rgba(59,130,246,0.3)]">
                                Iniciar Venda Agora <ArrowRight className="h-5 w-5" />
                            </Link>
                            <button className="bg-white/5 backdrop-blur-lg hover:bg-white/10 text-white border border-white/20 px-10 py-5 rounded-full font-bold transition-all flex items-center justify-center gap-3">
                                Exploração Técnica
                            </button>
                        </div>
                    </div>
                </div>

                {/* Scroll Indicator */}
                <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-white/50 animate-bounce">
                    <span className="text-[10px] font-bold uppercase tracking-widest">Saiba Mais</span>
                    <MousePointer2 className="h-5 w-5" />
                </div>
            </section>

            {/* Core Values / Stats Bar */}
            <section className="bg-slate-900 py-16 px-6">
                <div className="max-w-[1280px] mx-auto">
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <Shield className="h-8 w-8" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-xl mb-1">Segurança</h3>
                                <p className="text-slate-400 text-sm">Transações auditadas e seguradas de ponta a ponta.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <Clock className="h-8 w-8" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-xl mb-1">Agilidade</h3>
                                <p className="text-slate-400 text-sm">Venda concluída em até 24h com pagamento instantâneo.</p>
                            </div>
                        </div>
                        <div className="flex items-center gap-6">
                            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary">
                                <Globe className="h-8 w-8" />
                            </div>
                            <div>
                                <h3 className="text-white font-bold text-xl mb-1">Conectividade</h3>
                                <p className="text-slate-400 text-sm">+1.500 lojistas prontos para ofertar no seu carro.</p>
                            </div>
                        </div>
                    </div>
                </div>
            </section>

            {/* How It Works - Detailed Steps */}
            <section className="py-32 px-6">
                <div className="max-w-[1280px] mx-auto">
                    <div className="text-center mb-24 max-w-2xl mx-auto">
                        <h2 className="text-4xl md:text-5xl font-black mb-6 text-slate-900 dark:text-white tracking-tight">Um processo pensado no usuário</h2>
                        <p className="text-slate-500 font-medium text-lg">Deixamos a complexidade técnica nos bastidores para que sua experiência seja fluida e intuitiva.</p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-12 relative">
                        {/* Connecting Line */}
                        <div className="hidden lg:block absolute top-[45px] left-0 w-full h-px bg-slate-100 dark:bg-slate-800 -z-10"></div>

                        {steps.map((step, idx) => (
                            <div key={idx} className="flex flex-col items-center text-center group">
                                <div className={`w-24 h-24 ${step.color} rounded-[32px] flex items-center justify-center text-white mb-8 shadow-2xl shadow-primary/10 group-hover:scale-110 transition-transform duration-500 relative ring-8 ring-white dark:ring-background-dark`}>
                                    <step.icon className="h-10 w-10" />
                                    <div className="absolute -top-3 -right-3 w-8 h-8 rounded-full bg-slate-900 text-white text-xs font-black flex items-center justify-center">
                                        {idx + 1}
                                    </div>
                                </div>
                                <h3 className="text-2xl font-bold mb-4 text-slate-900 dark:text-white tracking-tight">{step.title}</h3>
                                <p className="text-slate-500 dark:text-slate-400 leading-relaxed text-sm">{step.desc}</p>
                            </div>
                        ))}
                    </div>
                </div>
            </section>

            {/* Interactive CTA Section */}
            <section className="py-24 px-6 bg-slate-50 dark:bg-slate-900/50">
                <div className="max-w-6xl mx-auto">
                    <div className="bg-primary rounded-[40px] p-12 md:p-20 text-white relative overflow-hidden flex flex-col items-center text-center shadow-2xl">
                        <div className="absolute inset-0 opacity-20 bg-[radial-gradient(circle_at_50%_50%,rgba(255,255,255,0.4),transparent)]"></div>
                        <h2 className="text-4xl md:text-6xl font-black mb-8 relative z-10">Pronto para a melhor oferta?</h2>
                        <p className="text-blue-100 text-lg mb-12 max-w-2xl relative z-10 leading-relaxed">
                            Não perca tempo com anúncios sem retorno ou visitas desagradáveis a concessionárias. Deixe a tecnologia do Repasse Seguro trabalhar por você.
                        </p>
                        <Link to="/seller/register" className="bg-white text-primary px-12 py-6 rounded-full font-black text-xl hover:bg-blue-50 transition-all hover:scale-105 shadow-2xl shadow-black/10 relative z-10">
                            Avaliar meu carro agora
                        </Link>
                    </div>
                </div>
            </section>
        </div>
    );
};

export default HowItWorks;
