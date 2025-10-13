import { useAppSelector } from '../../hooks'
import { selectCartItems, selectCartTotal } from '../../store/slices/cartSlice'
import styles from './MiniCart.module.css'

export const MiniCart = () => {
  const items = useAppSelector(selectCartItems)
  const total = useAppSelector(selectCartTotal)
  if (items.length === 0) return null

  return (
    <div className={styles.root}>
      {items.map(it => (
        <div key={it.id} className={styles.row}>
          <img src={it.image} alt={it.title} />
          <div className={styles.info}>
            <div className={styles.title}>{it.title}</div>
            <div className={styles.meta}>{it.quantity} × {it.price.toLocaleString('ru-RU')}₸</div>
          </div>
        </div>
      ))}
      <div className={styles.total}>
        <span>Итого</span>
        <span>{total.toLocaleString('ru-RU')}₸</span>
      </div>
    </div>
  )
}