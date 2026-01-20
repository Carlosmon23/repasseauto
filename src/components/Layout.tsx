import { Outlet } from 'react-router-dom';
import Header from './Header';
import Footer from './Footer';
import { useMockData } from '../context/MockContext';

const Layout = () => {
    const { theme } = useMockData();

    return (
        <div className={theme}>
            <div className="min-h-screen flex flex-col bg-background-light dark:bg-background-dark font-display text-slate-900 dark:text-white transition-colors duration-300">
                <Header />
                <main className="flex-grow">
                    <Outlet />
                </main>
                <Footer />
            </div>
        </div>
    );
};

export default Layout;
