import { Suspense, lazy } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { LoadingState } from './components/ui/LoadingState';
import { CatalogPage } from './pages/CatalogPage';

const DessertDetailsPage = lazy(() =>
  import('./pages/DessertDetailsPage').then((module) => ({
    default: module.DessertDetailsPage,
  }))
);

const OrderPage = lazy(() =>
  import('./pages/OrderPage').then((module) => ({
    default: module.OrderPage,
  }))
);

const ReviewsPage = lazy(() =>
  import('./pages/ReviewsPage').then((module) => ({
    default: module.ReviewsPage,
  }))
);

const NotFoundPage = lazy(() =>
  import('./pages/NotFoundPage').then((module) => ({
    default: module.NotFoundPage,
  }))
);

function PageFallback() {
  return (
    <main id="main-content" tabIndex={-1} className="container page-section">
      <LoadingState label="Завантажуємо сторінку..." />
    </main>
  );
}

export default function App() {
  return (
    <BrowserRouter>
      <div className="app-shell">
        <Header />

        <Suspense fallback={<PageFallback />}>
          <Routes>
            <Route path="/" element={<CatalogPage />} />
            <Route path="/desserts/:id" element={<DessertDetailsPage />} />
            <Route path="/order" element={<OrderPage />} />
            <Route path="/reviews" element={<ReviewsPage />} />
            <Route path="*" element={<NotFoundPage />} />
          </Routes>
        </Suspense>

        <Footer />
      </div>
    </BrowserRouter>
  );
}
