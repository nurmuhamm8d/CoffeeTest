import { useAppDispatch, useAppSelector } from '../../hooks'
import { selectCartItems, selectCartTotal, addItem, removeItem, clearCart } from '../../store/slices/cartSlice'
import s from './CartSidebar.module.css'

export const CartSidebar = () => {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const total = useAppSelector(selectCartTotal)

  if (items.length === 0) return null

  return (
    <aside className={s.root}>
      <div className={s.head}>
        <h3>Корзина</h3>
        <button onClick={() => dispatch(clearCart())}>Очистить</button>
      </div>

      <div className={s.list}>
        {items.map(it => (
          <div className={s.row} key={it.id}>
            <img src={it.image} alt={it.title} />
            <div className={s.info}>
              <div className={s.title}>{it.title}</div>
              <div className={s.price}>{it.price.toLocaleString('ru-RU')}₸/шт</div>
            </div>
            <div className={s.controls}>
              <button onClick={() => dispatch(removeItem({ id: it.id }))}>🗑</button>
              <div className={s.qty}>{it.quantity}</div>
              <button onClick={() => dispatch(addItem({ 
                id: it.id, 
                title: it.title, 
                image: it.image, 
                price: it.price, 
                weight: it.weight, 
                articleNumber: it.articleNumber, 
                inStock: it.inStock 
              }))}>+</button>
            </div>
          </div>
        ))}
      </div>

      <div className={s.footer}>
        <span>Итого</span>
        <span>{total.toLocaleString('ru-RU')}₸</span>
      </div>
    </aside>
  )
}