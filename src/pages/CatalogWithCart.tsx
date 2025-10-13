import { CatalogPage } from './CatalogPage/CatalogPage'
import { useAppSelector } from '../hooks'
import { selectCartItems } from '../store/slices/cartSlice'
import styles from './CatalogWithCart.module.css'
import { Cart } from '../components/Cart'

const CatalogWithCart = () => {
  const items = useAppSelector(selectCartItems)
  return (
    <div className={styles.wrap}>
      <CatalogPage />
      {items.length > 0 && <Cart />}
    </div>
  )
}

export default CatalogWithCart
