import { useState } from 'react'
import { Link, useNavigate } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import s from './Header.module.css'
import { MobileNavSidebar } from '../Sidebar/MobileNavSidebar'
import { CartSidebar } from '../CartSidebar/CartSidebar'

export const Header = () => {
  const { i18n, t } = useTranslation()
  const [menuOpen, setMenuOpen] = useState(false)
  const [cartOpen, setCartOpen] = useState(false)
  const navigate = useNavigate()
  const langText = i18n.language === 'ru' ? 'ENG' : 'RUS'

  const toggleLang = () => {
    const next = i18n.language === 'ru' ? 'en' : 'ru'
    i18n.changeLanguage(next)
    localStorage.setItem('lang', next)
  }

  return (
    <header className={s.header}>
      <div className={s.inner}>
        <Link to="/" className={s.logo}>COFFEINO</Link>
        <nav className={s.nav}>
          <Link to="/" className={s.link}>{t('header.home')}</Link>
          <Link to="/catalog" className={s.link}>{t('header.catalog')}</Link>
          <Link to="/order" className={s.link}>{t('header.tracking')}</Link>
          <Link to="/about" className={s.link}>{t('header.about')}</Link>
          <Link to="/contacts" className={s.link}>{t('header.contacts')}</Link>
        </nav>
        <div className={s.langWrap}>
          <button className={s.langChip} onClick={toggleLang}>
            <span className={s.langText}>{i18n.language === 'ru' ? 'RUS' : 'ENG'}</span>
            <svg className={s.langArrow} viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L4 4L7 1" stroke="#523A29" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>

      <div className={s.mobileWrap}>
        <div className={s.statusRow}>
          <div className={s.time}>9:41</div>
          <div className={s.statusIcons}>
            <img src="/Network.svg" alt="" />
            <img src="/Wifi.svg" alt="" />
            <img src="/Battery.svg" alt="" />
          </div>
        </div>

        <div className={s.navRow}>
          <button type="button" className={`${s.mBtn} ${s.hamb}`} onClick={() => setMenuOpen(true)}>
            <img src="/Humburger.svg" alt="" width={18} height={12} />
          </button>

          <button type="button" className={`${s.mChip} ${s.lang}`} onClick={toggleLang}>
            {langText}
            <img src="/ArrowDown.svg" alt="" width={16} height={16} />
          </button>

          <div className={`${s.mBrand} ${s.brand}`}>COFFEINO</div>

          <button type="button" className={`${s.mChip} ${s.catalog}`} onClick={() => navigate('/catalog')}>
            {t('header.catalog')}
          </button>

          <button type="button" className={`${s.mBtn} ${s.cart}`} onClick={() => setCartOpen(true)}>
            <img src="/Shopping_Cart.svg" alt="" width={16} height={16} />
          </button>
        </div>
      </div>

      <MobileNavSidebar isOpen={menuOpen} onClose={() => setMenuOpen(false)} />
      <CartSidebar isOpen={cartOpen} onClose={() => setCartOpen(false)} />
    </header>
  )
}
