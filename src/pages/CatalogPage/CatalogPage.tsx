import { useDispatch, useSelector } from 'react-redux'
import { useTranslation } from 'react-i18next'
import { addItem, removeItem, clearItem, selectItemQuantity, selectCartItems } from '../../store/slices/cartSlice'
import { Cart } from '../../components/Cart'
import productsRaw from '../../data/products.json'
import type { RootState } from '../../store/store'
import s from './CatalogPage.module.css'
import { useState } from 'react'


type ProductData = {
  id: string
  name: { ru: string; en: string }
  weight: string
  price: number
  isNew?: boolean
  image: string
  description: { ru: string; en: string }
  articleNumber?: string
  specifications: {
    type: string
    roasting: string
    form: string
    composition: string
    volume: string
    originCountry: string
    manufacturerCountry: string
  }
  inStock: boolean
  stock?: number
}

type ProductVM = {
  id: string
  title: string
  description: string
  sku: string
  weight: string
  price: number
  isNew?: boolean
  image: string
  specifications: {
    type: string
    roasting: string
    form: string
    composition: string
    volume: string
    originCountry: string
    manufacturerCountry: string
  }
  inStock: boolean
  stock?: number
}

export const CatalogPage = () => {
  const { t, i18n } = useTranslation()
  const locale = (i18n.language === 'en' ? 'en' : 'ru') as 'ru' | 'en'
  const cartItems = useSelector(selectCartItems)

  const products: ProductVM[] = (productsRaw as ProductData[]).map(p => ({
    id: p.id,
    title: p.name[locale],
    description: p.description[locale],
    sku: p.articleNumber ?? `${p.id}`,
    weight: p.weight,
    price: p.price,
    isNew: p.isNew,
    image: p.image,
    specifications: p.specifications,
    inStock: p.inStock,
    stock: p.stock
  }))

  return (
    <div className={s.page}>
      <div className={s.container}>
        <div className={s.layout}>
          <main className={s.mainCol}>
            <h2 className={s.heading}>{t('catalog.title')}</h2>
            <div className={s.productList}>
              {products.map(p => (
                <ProductCard key={p.id} product={p} />
              ))}
            </div>
          </main>
          <aside className={s.asideCol}>
            {cartItems.length > 0 && (
              <div className={s.cartSticky}>
                <Cart />
              </div>
            )}
          </aside>
        </div>
      </div>
    </div>
  )
}

type ProductCardProps = { product: ProductVM }

const ProductCard = ({ product }: ProductCardProps) => {
  const { t, i18n } = useTranslation()
  const dispatch = useDispatch()
  const qty = useSelector((state: RootState) => selectItemQuantity(state, product.id))
  const addLabel = i18n.language === 'en' ? 'Add to cart' : 'Добавить в корзину'
  const moreLabel = i18n.language === 'en' ? 'More details' : 'Подробнее'
  const [isExpanded, setIsExpanded] = useState(false)


  const handleAdd = () => {
    dispatch(addItem({
      id: product.id,
      title: product.title,
      image: product.image,
      price: product.price,
      weight: product.weight,
      articleNumber: product.sku,
      inStock: product.inStock,
      stock: product.stock
    }))
  }

  const handleRemove = () => {
    if (qty === 1) {
      dispatch(clearItem({ id: product.id }))
    } else {
      dispatch(removeItem({ id: product.id }))
    }
  }

  const roastIcons = Array.from({ length: 5 }, (_, i) => i)

  return (
    <article className={s.card}>
      <div className={s.cardLeft}>
        <div className={s.imgBox}>
          <img src={product.image} alt={product.title} className={s.img} />
        </div>
        {product.isNew && <div className={s.badge}>{t('product.new')}</div>}
      </div>

      <div className={s.cardRight}>
        <div className={s.meta}>
          <div className={s.sku}>{t('product.article')}: {product.sku}</div>
          <h3 className={s.title}>{product.title}</h3>
        </div>

        <div className={s.specWrap}>
          <div className={s.specLeft}>
            <div className={s.specLabel}>{t('product.type')}:</div>
            <div className={s.specLabel}>{t('product.roasting')}:</div>
            <div className={s.specLabel}>{t('product.form')}:</div>
            <div className={s.specLabel}>{t('product.composition')}:</div>
            <div className={s.specLabel}>{t('product.volume')}:</div>
            <div className={`${s.specLabel} ${s.specOrigin}`}>Страна происхождения:</div>
            <div className={`${s.specLabel} ${s.specManufacturer}`}>Страна производитель:</div>
          </div>
          <div className={s.specRight}>
            <div className={s.specVal}>{t('product.coffee')}</div>
            <div className={s.roastRow}>
              {roastIcons.map(i => (
                <img key={i} src="/bean.svg" alt="" className={s.beanIcon} style={{ opacity: i < 3 ? 1 : 0.25 }} />
              ))}
            </div>
            <div className={s.specVal}>{t('product.beans')}</div>
            <div className={s.specVal}>{t('product.arabica')}</div>
            <div className={s.specVal}>{product.specifications.volume}</div>
            <div className={`${s.specVal} ${s.specOriginVal}`}>{product.specifications.originCountry}</div>
            <div className={`${s.specVal} ${s.specManufacturerVal}`}>{product.specifications.manufacturerCountry}</div>
          </div>
        </div>
      </div>
      
      <div className={s.weightRow}>
        <div className={`${s.weightChip} ${s.weightDesk}`}>500g (1)</div>
        <div className={`${s.weightChip} ${s.weightMob}`}>500g</div>
      </div>

      <div className={s.descWrap}>
        <p className={`${s.desc} ${isExpanded ? s.descExpanded : ''}`}>{product.description}</p>
        <button
          className={isExpanded ? s.more + ' ' + s.moreOpen : s.more}
          type="button"
          onClick={() => setIsExpanded(v => !v)}
          aria-expanded={isExpanded}>
          <span>{isExpanded ? (i18n.language === 'en' ? 'Less' : 'Скрыть') : moreLabel}</span>
          <img className={s.moreIcon} src="/ArrDown.svg" alt="" />
        </button>
      </div>

      <hr className={s.divider} />

      <div className={s.bottom}>
        <div className={s.price}>{product.price.toLocaleString('ru-RU')}₸</div>

        <div className={s.controls}>
          <button className={s.ctrlBtn} onClick={handleRemove} aria-label="remove one">
            <img src="/trash-can-outline.svg" alt="" width="16" height="16" />
          </button>
          <div className={s.ctrlQty}>{qty}</div>
          <button className={s.ctrlBtn} onClick={handleAdd} aria-label="add one">+</button>
        </div>

        <button className={s.addBtn} onClick={handleAdd}>
          <img className={s.addIcon} src="/SuperCart.svg" alt="" />
          <span>{addLabel}</span>
        </button>
      </div>
    </article>
  )
}