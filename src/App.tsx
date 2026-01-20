import { Routes, Route } from 'react-router-dom';
import Layout from './components/Layout';
import Landing from './pages/Landing';
import SellerRoutes from './pages/Seller/SellerRoutes';
import DealerRoutes from './pages/Dealer/DealerRoutes';
import ChatView from './pages/Chat/ChatView';
import CheckoutView from './pages/Checkout/CheckoutView';

function App() {
  return (
    <Routes>
      <Route path="/" element={<Layout />}>
        <Route index element={<Landing />} />
        <Route path="seller/*" element={<SellerRoutes />} />
        <Route path="dealer/*" element={<DealerRoutes />} />
        <Route path="chat/:offerId" element={<ChatView />} />
        <Route path="checkout/:offerId" element={<CheckoutView />} />
      </Route>
    </Routes>
  );
}

export default App;
