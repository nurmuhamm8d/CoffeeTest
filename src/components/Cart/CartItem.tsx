import { useDispatch } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { addItem, removeItem, clearItem } from '../../store/slices/cartSlice'
import type { CartItem as CartItemType } from '../../store/slices/cartSlice'
import s from './CartItem.module.css'

type Props = {
  item: CartItemType
}

export const CartItem = ({ item }: Props) => {
  const { t } = useTranslation()
  const dispatch = useDispatch()

  const handleAdd = () => {
    dispatch(addItem({
      id: item.id,
      title: item.title,
      image: item.image,
      price: item.price,
      weight: item.weight,
      articleNumber: item.articleNumber,
      inStock: item.inStock,
      stock: item.stock
    }))
  }

  const handleRemove = () => {
    dispatch(removeItem({ id: item.id }))
  }

  const handleClear = () => {
    dispatch(clearItem({ id: item.id }))
  }

  const stockLeft = (item.stock ?? 0) - item.quantity

  return (
    <div className={s.item}>
      <div className={s.imageBox}>
        <img src={item.image} alt={item.title} className={s.image} />
      </div>

      <div className={s.info}>
        <div className={s.titleRow}>
          <div className={s.title}>
            {item.title} {item.weight}
          </div>
        </div>

        <div className={s.priceRow}>
          <div className={s.price}>{item.price.toLocaleString('ru-RU')}₸/шт</div>

          <div className={s.controls}>
            {item.quantity === 1 ? (
              <button className={s.minusBtn} onClick={handleClear} aria-label="remove">
                <img src="/trash-can-outline.svg" alt="" width="12" height="12" />
              </button>
            ) : (
              <button className={s.minusBtn} onClick={handleRemove} aria-label="decrease">
                −
              </button>
            )}
            <div className={s.qty}>{item.quantity}</div>
            <button 
              className={s.plusBtn} 
              onClick={handleAdd}
              disabled={item.stock !== undefined && item.quantity >= item.stock}
              aria-label="increase"
            >
              +
            </button>

            {item.stock !== undefined && stockLeft <= 25 && stockLeft > 0 && (
              <div className={s.stockWarn}>
                осталось {stockLeft} шт на складе
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  )
}