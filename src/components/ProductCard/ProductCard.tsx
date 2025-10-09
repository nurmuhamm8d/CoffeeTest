import { useState } from 'react';
import { useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { ShoppingCart } from 'lucide-react';
import { Product } from '../../types/product';
import { addToCart } from '../../store/slices/cartSlice';
import i18n from '../../i18n/config';
import styles from './ProductCard.module.css';

interface ProductCardProps {
  product: Product;
}

export const ProductCard = ({ product }: ProductCardProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const [quantity, setQuantity] = useState(1);
  const [showMore, setShowMore] = useState(false);

  const handleIncrement = () => setQuantity((prev) => prev + 1);
  const handleDecrement = () => setQuantity((prev) => (prev > 1 ? prev - 1 : 1));

  const handleAddToCart = () => {
    for (let i = 0; i < quantity; i++) {
      dispatch(addToCart(product.id));
    }
  };

  const renderStars = () => {
    return (
      <div className={styles.stars}>
        <span>★</span>
        <span>★</span>
        <span>★</span>
      </div>
    );
  };

  return (
    <div className={styles.card}>
      <div className={styles.imageSection}>
        {product.isNew && <div className={styles.newBadge}>{t('product.new')}</div>}
        <div className={styles.imageWrapper}>
          <img
            src={product.image}
            alt={product.name[i18n.language as 'ru' | 'en']}
            className={styles.productImage}
          />
        </div>
        <div className={styles.weightBadge}>{product.weight}</div>
      </div>

      <div className={styles.contentSection}>
        <div className={styles.header}>
          <div className={styles.articleNumber}>{t('product.article')} {product.articleNumber}</div>
          <h3 className={styles.productName}>{product.name[i18n.language as 'ru' | 'en']}</h3>
        </div>

        <div className={styles.specsGrid}>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>{t('product.type')}</span>
            <span className={styles.specValue}>{product.specifications.type}</span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>{t('product.roasting')}</span>
            {renderStars()}
          </div>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>{t('product.form')}</span>
            <span className={styles.specValue}>{product.specifications.roasting}</span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>{t('product.composition')}</span>
            <span className={styles.specValue}>{product.specifications.grinding}</span>
          </div>
          <div className={styles.specRow}>
            <span className={styles.specLabel}>{t('product.volume')}</span>
            <span className={styles.specValue}>{product.weight}</span>
          </div>
        </div>

        <div className={styles.descriptionBlock}>
          <p className={styles.description}>
            {showMore ? product.description[i18n.language as 'ru' | 'en'] : `${product.description[i18n.language as 'ru' | 'en'].slice(0, 150)}...`}
          </p>
          <button className={styles.moreButton} onClick={() => setShowMore(!showMore)}>
            {t('product.more')} {showMore ? '▲' : '▼'}
          </button>
        </div>

        <div className={styles.footer}>
          <div className={styles.price}>{product.price.toLocaleString()} ₸</div>
          <div className={styles.controls}>
            <button className={styles.quantityButton} onClick={handleDecrement}>−</button>
            <span className={styles.quantity}>{quantity}</span>
            <button className={styles.quantityButton} onClick={handleIncrement}>+</button>
            <button className={styles.addToCartButton} onClick={handleAddToCart}>
              <ShoppingCart size={16} />
              {t('product.addToCart')}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
