import { useAppDispatch, useAppSelector } from '../../hooks'
import { selectCartItems, selectCartTotal, addItem, removeItem, clearCart } from '../../store/slices/cartSlice'
import s from './CartSidebar.module.css'

type Props = {
  isOpen: boolean
  onClose: () => void
}

export const CartSidebar = ({ isOpen, onClose }: Props) => {
  const dispatch = useAppDispatch()
  const items = useAppSelector(selectCartItems)
  const total = useAppSelector(selectCartTotal)

  return (
    <>
      <div className={`${s.overlay} ${isOpen ? s.open : ''}`} onClick={onClose} />
      <aside className={`${s.sheet} ${isOpen ? s.sheetOpen : ''}`}>
        <div className={s.head}>
          <h3 className={s.title}>Корзина</h3>
          <button className={s.clear} onClick={() => dispatch(clearCart())}>Очистить</button>
        </div>

        <div className={s.items}>
          {items.map(it => (
            <div className={s.card} key={it.id}>
              <div className={s.thumb}><img src={it.image} alt="" /></div>
              <div className={s.info}>
                <div className={s.name}>{it.title} {it.weight}</div>
                <div className={s.unitPrice}>{it.price.toLocaleString('ru-RU')}₸/шт</div>
                <div className={s.qtyRow}>
                  <button className={s.btn} onClick={() => dispatch(removeItem({ id: it.id }))}>−</button>
                  <div className={s.qtyBox}>{it.quantity}</div>
                  <button className={s.btn} onClick={() => dispatch(addItem({ id: it.id, title: it.title, image: it.image, price: it.price, weight: it.weight, articleNumber: it.articleNumber, inStock: it.inStock, stock: it.stock }))}>+</button>
                </div>
              </div>
              <button className={s.trash} onClick={() => dispatch(removeItem({ id: it.id }))}>
                <img src="/trash-can-outline.svg" alt="" width="12" height="12" />
              </button>
            </div>
          ))}
        </div>

        <div className={s.footer}>
          <div className={s.totalRow}>
            <div className={s.totalTitle}>Итого к оплате</div>
            <div className={s.totalValue}>{total.toLocaleString('ru-RU')}₸</div>
          </div>
          <button className={s.checkout}>Оформить заказ</button>
        </div>
      </aside>
    </>
  )
}
