import { useEffect, useState } from 'react'
import { CatalogPage } from './CatalogPage/CatalogPage'
import { useAppSelector } from '../hooks'
import { selectCartItems } from '../store/slices/cartSlice'
import styles from './CatalogWithCart.module.css'
import { Cart } from '../components/Cart'

const CatalogWithCart = () => {
  const items = useAppSelector(selectCartItems)
  const [isMobile, setIsMobile] = useState<boolean>(
    typeof window !== 'undefined' ? window.matchMedia('(max-width: 440px)').matches : false
  )

  useEffect(() => {
    const mql = window.matchMedia('(max-width: 440px)')
    const onChange = () => setIsMobile(mql.matches)
    mql.addEventListener('change', onChange)
    return () => mql.removeEventListener('change', onChange)
  }, [])

  return (
    <div className={styles.wrap}>
      <div className={styles.catalogCol}>
        <CatalogPage />
      </div>
      {!isMobile && items.length > 0 && (
        <div className={styles.desktopCart}>
          <Cart />
        </div>
      )}
    </div>
  )
}

export default CatalogWithCart
