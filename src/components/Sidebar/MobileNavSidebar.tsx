import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import s from './MobileNavSidebar.module.css'

type Props = {
  isOpen: boolean
  onClose: () => void
}

export const MobileNavSidebar = ({ isOpen, onClose }: Props) => {
  const { t } = useTranslation()

  if (!isOpen) return null

  return (
    <>
      <div className={s.overlay} onClick={onClose} />
      <div className={s.sidebar}>
        <div className={s.header}>
          <div className={s.logo}>COFFEINO</div>
          <button className={s.closeBtn} onClick={onClose}>
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none">
              <path d="M18 6L6 18M6 6L18 18" stroke="#525252" strokeWidth="2" strokeLinecap="round"/>
            </svg>
          </button>
        </div>

        <nav className={s.nav}>
          <div className={s.navItemFirst}>
            <div className={s.bullet} />
            <Link to="/" className={s.navLink} onClick={onClose}>
              {t('header.home')}
            </Link>
          </div>
          <Link to="/catalog" className={s.navLink} onClick={onClose}>
            {t('header.catalog')}
          </Link>
          <Link to="/order" className={s.navLink} onClick={onClose}>
            {t('header.tracking')}
          </Link>
          <Link to="/about" className={s.navLink} onClick={onClose}>
            {t('header.about')}
          </Link>
          <Link to="/contacts" className={s.navLink} onClick={onClose}>
            {t('header.contacts')}
          </Link>
        </nav>
      </div>
    </>
  )
}