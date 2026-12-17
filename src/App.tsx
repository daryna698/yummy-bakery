import { useEffect, useState } from 'react';
import { BrowserRouter, Route, Routes } from 'react-router';
import { Header } from './components/Header';
import { CatalogPage } from './pages/CatalogPage';
import { DessertDetailsPage } from './pages/DessertDetailsPage';
import { NotFoundPage } from './pages/NotFoundPage';
import { OrderPage } from './pages/OrderPage';
import { ReviewsPage } from './pages/ReviewsPage';
import type { Dessert, DessertOption } from './data/desserts';
import type { SelectedItem } from './types/order';

const STORAGE_KEY = 'yummy_bakery_draft';

export default function App() {
  const [selectedItems, setSelectedItems] = useState<SelectedItem[]>(() => {
    const saved = localStorage.getItem(STORAGE_KEY);
    return saved ? (JSON.parse(saved) as SelectedItem[]) : [];
  });

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(selectedItems));
    document.title =
      selectedItems.length > 0
        ? `Yummy Bakery (${selectedItems.length}) — Різдвяний каталог`
        : 'Yummy Bakery — Різдвяний каталог солодощів';
  }, [selectedItems]);

  function handleSelectOption(dessert: Dessert, option: DessertOption) {
    setSelectedItems((prev) => [
      ...prev,
      {
        key: `${dessert.id}-${option.id}-${Date.now()}`,
        dessertId: dessert.id,
        title: dessert.title,
        optionLabel: option.label,
        price: option.price,
      },
    ]);
  }

  function handleRemoveItem(key: string) {
    setSelectedItems((prev) => prev.filter((item) => item.key !== key));
  }

  return (
    <BrowserRouter>
      <Header selectedCount={selectedItems.length} />

      <Routes>
        <Route
          path="/"
          element={<CatalogPage onSelectOption={handleSelectOption} />}
        />
        <Route
          path="/desserts/:id"
          element={<DessertDetailsPage onSelectOption={handleSelectOption} />}
        />
        <Route
          path="/order"
          element={
            <OrderPage items={selectedItems} onRemoveItem={handleRemoveItem} />
          }
        />
        <Route path="/reviews" element={<ReviewsPage />} />
        <Route path="*" element={<NotFoundPage />} />
      </Routes>
    </BrowserRouter>
  );
}
