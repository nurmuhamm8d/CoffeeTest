import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { selectCartItems, selectCartTotal, clearCart } from '../../store/slices/cartSlice'
import { CartItem } from './CartItem'
import s from './Cart.module.css'

export const Cart = () => {
  const { t } = useTranslation()
  const dispatch = useDispatch()
  const items = useSelector(selectCartItems)
  const total = useSelector(selectCartTotal)

  return (
    <div className={s.cart}>
      <div className={s.header}>
        <div className={s.title}>{t('cart.title')}</div>
        {items.length > 0 && (
          <button className={s.clearBtn} onClick={() => dispatch(clearCart())}>
            {t('cart.clear')}
          </button>
        )}
      </div>

      <div className={s.items}>
        {items.length === 0 ? (
          <div className={s.empty}>Корзина пуста</div>
        ) : (
          items.map((item, index) => (
            <div key={item.id}>
              <CartItem item={item} />
              {index < items.length - 1 && <div className={s.divider} />}
            </div>
          ))
        )}
      </div>

      <div className={s.footer}>
        <div className={s.divider} />
        <div className={s.totalRow}>
          <div className={s.totalLabel}>{t('cart.total')}</div>
          <div className={s.totalValue}>{total.toLocaleString('ru-RU')}₸</div>
        </div>
        <button 
          className={s.checkoutBtn}
          disabled={items.length === 0}
        >
          {t('cart.checkout')}
        </button>
      </div>
    </div>
  )
}