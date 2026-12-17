import { BrowserRouter, Route, Routes } from 'react-router';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { OrderProvider } from './context/OrderProvider';
import { CatalogPage } from './pages/CatalogPage';
import { DessertDetailsPage } from './pages/DessertDetailsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OrderPage } from './pages/OrderPage';
import { ReviewsPage } from './pages/ReviewsPage';

export default function App() {
  return (
    <OrderProvider>
      <BrowserRouter>
        <div className="app-shell">
          <Header />

          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/desserts/:id" element={<DessertDetailsPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>

          <Footer />
        </div>
      </BrowserRouter>
    </OrderProvider>
  );
}