import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Provider } from 'react-redux';
import { store } from './store/store';
import { Header } from './components/Header/Header';
import { Footer } from './components/Footer/Footer';
import { CatalogPage } from './pages/CatalogPage/CatalogPage';

const PlaceholderPage = ({ title }: { title: string }) => (
  <div style={{ padding: '40px', textAlign: 'center' }}>
    <h1>{title}</h1>
  </div>
);

function App() {
  return (
    <Provider store={store}>
      <BrowserRouter>
        <Header onCartClick={() => {}} />
        <Routes>
          <Route path="/" element={<CatalogPage />} />
          <Route path="/catalog" element={<CatalogPage />} />
          <Route path="/order" element={<PlaceholderPage title="Поиск заказа" />} />
          <Route path="/about" element={<PlaceholderPage title="О нас" />} />
          <Route path="/contacts" element={<PlaceholderPage title="Контакты" />} />
          <Route path="/promotions" element={<PlaceholderPage title="Акции" />} />
          <Route path="/privacy" element={<PlaceholderPage title="Публичная оферта" />} />
          <Route path="/confidentiality" element={<PlaceholderPage title="Политика конфиденциальности" />} />
        </Routes>
        <Footer />
      </BrowserRouter>
    </Provider>
  );
}

export default App;
