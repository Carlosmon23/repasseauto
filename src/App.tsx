import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import SellerRoutes from './pages/Seller/SellerRoutes';
import DealerRoutes from './pages/Dealer/DealerRoutes';
import ChatView from './pages/Chat/ChatView';
import CheckoutView from './pages/Checkout/CheckoutView';
import About from './pages/About';
import HowItWorks from './pages/HowItWorks';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="about" element={<About />} />
        <Route path="how-it-works" element={<HowItWorks />} />
        <Route path="seller/*" element={<SellerRoutes />} />
        <Route path="dealer/*" element={<DealerRoutes />} />
        <Route path="chat/:offerId" element={<ChatView />} />
        <Route path="checkout/:offerId" element={<CheckoutView />} />
      </Route>
    </Routes>
  );
}

export default App;
