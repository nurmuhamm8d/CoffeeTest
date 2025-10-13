import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import s from './Header.module.css'

export const Header = () => {
  const { i18n, t } = useTranslation()
  const currentLang = i18n.language

  const toggleLanguage = () => {
    const newLang = currentLang === 'ru' ? 'en' : 'ru'
    i18n.changeLanguage(newLang)
    localStorage.setItem('lang', newLang)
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
          <button className={s.langChip} onClick={toggleLanguage}>
            <span className={s.langText}>{currentLang === 'ru' ? 'RUS' : 'ENG'}</span>
            <svg width="8" height="5" viewBox="0 0 8 5" fill="none" xmlns="http://www.w3.org/2000/svg">
              <path d="M1 1L4 4L7 1" stroke="#523A29" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
        </div>
      </div>
    </header>
  )
}