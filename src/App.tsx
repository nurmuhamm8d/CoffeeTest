import { BrowserRouter, Routes, Route } from 'react-router-dom'
import { Header } from './components/Header/Header'
import { Footer } from './components/Footer/Footer'
import { CatalogPage } from './pages/CatalogPage/CatalogPage'

const Stub = ({ title }: { title: string }) => (
  <div style={{
    padding: '60px 24px',
    maxWidth: 1440,
    margin: '0 auto',
    minHeight: '50vh',
    display: 'flex',
    alignItems: 'center',
    justifyContent: 'center',
    fontSize: '24px',
    color: '#525252'
  }}>
    {title}
  </div>
)

export default function App() {
  return (
    <BrowserRouter>
      <Header />
      <Routes>
        <Route path="/" element={<CatalogPage />} />
        <Route path="/catalog" element={<CatalogPage />} />
        <Route path="/order" element={<Stub title="Поиск заказа" />} />
        <Route path="/about" element={<Stub title="О нас" />} />
        <Route path="/contacts" element={<Stub title="Контакты" />} />
        <Route path="*" element={<CatalogPage />} />
      </Routes>
      <Footer />
    </BrowserRouter>
  )
}