import { useSelector, useDispatch } from 'react-redux';
import { useTranslation } from 'react-i18next';
import { ShoppingCart } from 'lucide-react';
import { clearCart, removeFromCart, selectCartItems, updateQuantity } from '../../store/slices/cartSlice';
import { useGetProductsQuery } from '../../store/api/productsApi';
import i18n from '../../i18n/config';
import styles from './CartSidebar.module.css';

export const CartSidebar = () => {
  const { t } = useTranslation();
  const dispatch = useDispatch();
  const cartItems = useSelector(selectCartItems);
  const { data: products = [] } = useGetProductsQuery();

  const handleClear = () => {
    dispatch(clearCart());
  };

  const handleUpdateQuantity = (productId: string, newQuantity: number) => {
    if (newQuantity <= 0) {
      dispatch(removeFromCart(productId));
    } else {
      dispatch(updateQuantity({ productId, quantity: newQuantity }));
    }
  };

  const cartWithDetails = cartItems.map((item) => {
    const product = products.find((p) => p.id === item.productId);
    return { ...item, product };
  });

  const total = cartWithDetails.reduce(
    (sum, item) => sum + (item.product?.price || 0) * item.quantity,
    0
  );

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <div className={styles.titleContainer}>
          <ShoppingCart size={24} strokeWidth={1.5} />
          <h2 className={styles.title}>{t('cart.title')}</h2>
        </div>
        <button className={styles.clearButton} onClick={handleClear}>
          {t('cart.clear')}
        </button>
      </div>

        <div className={styles.content}>
          {cartItems.length === 0 ? (
            <div className={styles.emptyCart}>{t('cart.empty')}</div>
          ) : (
            cartWithDetails.map((item) => {
              const stockLeft = 25;
              const price = item.product?.price || 0;

              return (
                <div key={item.productId} className={styles.cartItem}>
                  <div className={styles.itemHeader}>
                    <img
                      src={item.product?.image}
                      alt={item.product?.name[i18n.language as 'ru' | 'en']}
                      className={styles.itemImage}
                    />
                    <div className={styles.itemInfo}>
                      <h3 className={styles.itemName}>{item.product?.name[i18n.language as 'ru' | 'en']}</h3>
                      <div className={styles.itemWeight}>{item.product?.weight}</div>
                      <div className={styles.itemPrice}>{price.toLocaleString()} ₸/шт</div>
                    </div>
                  </div>

                  <div className={styles.itemFooter}>
                    <div className={styles.quantityControls}>
                      <button
                        className={styles.quantityButton}
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity - 1)}
                      >
                        −
                      </button>
                      <span className={styles.quantity}>{item.quantity}</span>
                      <button
                        className={styles.quantityButton}
                        onClick={() => handleUpdateQuantity(item.productId, item.quantity + 1)}
                      >
                        +
                      </button>
                    </div>
                    <div className={styles.stockInfo}>
                      осталось {stockLeft} шт на складе
                    </div>
                    <button
                      className={styles.removeButton}
                      onClick={() => dispatch(removeFromCart(item.productId))}
                    >
                      <img src="/trash-can-outline.svg" alt="Remove" className={styles.trashIcon} />
                    </button>
                  </div>
                </div>
              );
            })
          )}
        </div>

        {cartItems.length > 0 && (
          <div className={styles.footer}>
            <div className={styles.totalSection}>
              <span className={styles.totalLabel}>{t('cart.total')}</span>
              <span className={styles.totalPrice}>{total.toLocaleString()} ₸</span>
            </div>
            <button className={styles.checkoutButton}>{t('cart.checkout')}</button>
          </div>
        )}
    </div>
  );
};
