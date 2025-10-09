import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { selectCartItems, clearCart } from '../../store/slices/cartSlice';
import { useGetProductsQuery } from '../../store/api/productsApi';
import i18n from '../../i18n/config';
import styles from './MiniCart.module.css';

interface MiniCartProps {
  onCartClick: () => void;
}

export const MiniCart = ({ onCartClick }: MiniCartProps) => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const { data: products = [] } = useGetProductsQuery();

  if (cartItems.length === 0) return null;

  const cartWithDetails = cartItems.slice(0, 3).map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return { ...item, product };
  });

  const total = cartItems.reduce((sum, item) => {
    const product = products.find((p) => p.id === item.productId);
    return sum + (product?.price || 0) * item.quantity;
  }, 0);

  return (
    <div className={styles.miniCart}>
      <div className={styles.header}>
        <h3 className={styles.title}>{t('cart.title')}</h3>
        <button className={styles.clearButton} onClick={() => dispatch(clearCart())}>
          {t('cart.clear')}
        </button>
      </div>

      <div className={styles.items}>
        {cartWithDetails.map((item) => (
          <div key={item.productId} className={styles.item} onClick={onCartClick}>
            <img
              src={item.product?.image}
              alt={item.product?.name[i18n.language as 'ru' | 'en']}
              className={styles.itemImage}
            />
            <div className={styles.itemInfo}>
              <div className={styles.itemName}>{item.product?.name[i18n.language as 'ru' | 'en']}</div>
              <div className={styles.itemWeight}>{item.product?.weight}</div>
              <div className={styles.itemPrice}>
                {item.product?.price.toLocaleString()} ₸/шт
              </div>
            </div>
            {item.quantity > 1 && (
              <div className={styles.quantity}>×{item.quantity}</div>
            )}
          </div>
        ))}
      </div>

      <div className={styles.footer}>
        <div className={styles.total}>
          <span className={styles.totalLabel}>{t('cart.total')}</span>
          <span className={styles.totalPrice}>{total.toLocaleString()} ₸</span>
        </div>
        <button className={styles.checkoutButton} onClick={onCartClick}>
          {t('cart.checkout')}
        </button>
      </div>
    </div>
  );
};
