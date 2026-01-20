import { Car, Instagram, Facebook, Linkedin } from 'lucide-react';

const Footer = () => {
    return (
        <footer className="bg-white dark:bg-[#111118] border-t border-slate-200 dark:border-slate-800 pt-16 pb-8">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-5 gap-8 mb-12">
                    <div className="col-span-2 lg:col-span-2">
                        <div className="flex items-center gap-2 text-primary mb-4">
                            <Car className="h-8 w-8" />
                            <h2 className="text-[#111118] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
                                Repasse Seguro
                            </h2>
                        </div>
                        <p className="text-slate-500 dark:text-slate-400 text-sm mb-6 max-w-xs">
                            A plataforma mais segura do Brasil para conectar proprietários e lojistas. Transparência, agilidade e confiança.
                        </p>
                        <div className="flex gap-4">
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-colors">
                                <Instagram className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-colors">
                                <Facebook className="h-5 w-5" />
                            </a>
                            <a href="#" className="w-10 h-10 rounded-full bg-slate-100 dark:bg-slate-800 flex items-center justify-center text-slate-600 dark:text-slate-300 hover:bg-primary hover:text-white transition-colors">
                                <Linkedin className="h-5 w-5" />
                            </a>
                        </div>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Para Vendedores</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><a href="#" className="hover:text-primary">Como funciona</a></li>
                            <li><a href="#" className="hover:text-primary">Avaliação Grátis</a></li>
                            <li><a href="#" className="hover:text-primary">Dúvidas Frequentes</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Para Lojistas</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><a href="#" className="hover:text-primary">Seja um parceiro</a></li>
                            <li><a href="#" className="hover:text-primary">Ver estoque</a></li>
                            <li><a href="#" className="hover:text-primary">Planos</a></li>
                        </ul>
                    </div>

                    <div>
                        <h4 className="font-bold text-slate-900 dark:text-white mb-4">Institucional</h4>
                        <ul className="space-y-2 text-sm text-slate-600 dark:text-slate-400">
                            <li><a href="#" className="hover:text-primary">Sobre nós</a></li>
                            <li><a href="#" className="hover:text-primary">Contato</a></li>
                            <li><a href="#" className="hover:text-primary">Termos de Uso</a></li>
                        </ul>
                    </div>
                </div>

                <div className="pt-8 border-t border-slate-100 dark:border-slate-800 flex flex-col md:flex-row justify-between items-center gap-4">
                    <p className="text-sm text-slate-400">© 2026 Repasse Seguro. Todos os direitos reservados.</p>
                    <div className="flex gap-6 text-sm text-slate-400">
                        <a href="#" className="hover:text-primary">Privacidade</a>
                        <a href="#" className="hover:text-primary">Termos</a>
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
