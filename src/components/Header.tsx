import { Car, Menu, Sun, Moon } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useMockData } from '../context/MockContext';

const Header = () => {
    const { theme, toggleTheme } = useMockData();

    return (
        <div className="sticky top-0 z-50 w-full bg-white dark:bg-[#111118] border-b border-[#f0f0f4] dark:border-gray-800">
            <div className="max-w-[1280px] mx-auto px-4 sm:px-6 lg:px-8">
                <header className="flex h-16 items-center justify-between">
                    <div className="flex items-center gap-4">
                        <Link to="/" className="flex items-center gap-2 text-primary">
                            <Car className="h-8 w-8" />
                            <h2 className="text-[#111118] dark:text-white text-lg font-bold leading-tight tracking-[-0.015em]">
                                Repasse Seguro
                            </h2>
                        </Link>
                    </div>

                    <div className="hidden md:flex flex-1 justify-end gap-8 items-center">
                        <nav className="flex gap-6">
                            <Link to="/how-it-works" className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-white transition-colors">
                                Como funciona
                            </Link>
                            <Link to="/about" className="text-sm font-medium text-slate-600 hover:text-primary dark:text-slate-300 dark:hover:text-white transition-colors">
                                Sobre nós
                            </Link>
                        </nav>
                        <div className="flex gap-3 items-center">
                            <button
                                onClick={toggleTheme}
                                className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-800 text-slate-500 dark:text-slate-400 transition-colors"
                                title="Alternar Tema"
                            >
                                {theme === 'light' ? <Moon className="h-5 w-5" /> : <Sun className="h-5 w-5" />}
                            </button>
                            <Link to="/dealer" className="flex items-center justify-center rounded-lg h-9 px-4 border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 hover:bg-slate-50 dark:hover:bg-slate-700 text-slate-900 dark:text-white text-sm font-bold transition-colors">
                                <span className="truncate">Sou Lojista</span>
                            </Link>
                            <Link to="/seller" className="flex items-center justify-center rounded-lg h-9 px-4 bg-primary hover:bg-primary-hover text-white text-sm font-bold shadow-sm transition-all">
                                <span className="truncate">Sou Proprietário</span>
                            </Link>
                        </div>
                    </div>

                    <div className="md:hidden flex items-center">
                        <button className="text-slate-900 dark:text-white p-2">
                            <Menu />
                        </button>
                    </div>
                </header>
            </div>
        </div>
    );
};

export default Header;
