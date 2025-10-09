import { useTranslation } from 'react-i18next';
import { useGetProductsQuery } from '../../store/api/productsApi';
import { ProductCard } from '../../components/ProductCard/ProductCard';
import { CartSidebar } from '../../components/CartSidebar/CartSidebar';
import styles from './CatalogPage.module.css';

export const CatalogPage = () => {
  const { t } = useTranslation();
  const { data: products = [], isLoading } = useGetProductsQuery();

  if (isLoading) {
    return <div>Loading...</div>;
  }

  return (
    <div className={styles.page}>
      <div className={styles.layout}>
        <main className={styles.mainContent}>
          <h1 className={styles.pageTitle}>{t('catalog.title')}</h1>
          <div className={styles.productsGrid}>
            {products.map((product) => (
              <ProductCard key={product.id} product={product} />
            ))}
          </div>
        </main>
        <aside className={styles.cartColumn}>
          <CartSidebar />
        </aside>
      </div>
    </div>
  );
};
