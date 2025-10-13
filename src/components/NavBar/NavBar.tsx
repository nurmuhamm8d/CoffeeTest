import { useEffect, useMemo, useState } from 'react'
import { Link, useLocation } from 'react-router-dom'
import styles from './NavBar.module.css'

type Lang = 'RUS' | 'ENG'

export const NavBar = () => {
  const location = useLocation()
  const [lang, setLang] = useState<Lang>('RUS')

  useEffect(() => {
    const saved = (localStorage.getItem('lang') as Lang) || 'RUS'
    setLang(saved)
  }, [])

  const toggleLang = () => {
    const next: Lang = lang === 'RUS' ? 'ENG' : 'RUS'
    setLang(next)
    localStorage.setItem('lang', next)
  }

  const t = useMemo(() => {
    const ru = {
      home: 'Главная',
      catalog: 'Каталог',
      tracking: 'Поиск заказа',
      about: 'О нас',
      contacts: 'Контакты',
    }
    const en = {
      home: 'Home',
      catalog: 'Catalog',
      tracking: 'Tracking',
      about: 'About',
      contacts: 'Contacts',
    }
    return lang === 'RUS' ? ru : en
  }, [lang])

  return (
    <nav className={styles.nav}>
      <div className={styles.logo}>COFFEINO</div>
      <ul className={styles.menu}>
        <li className={styles.item}>
          <Link className={`${styles.link} ${location.pathname === '/' ? styles.active : ''}`} to="/">{t.home}</Link>
        </li>
        <li className={styles.item}>
          <Link className={`${styles.link} ${location.pathname === '/catalog' ? styles.active : ''}`} to="/catalog">{t.catalog}</Link>
        </li>
        <li className={styles.item}>
          <a className={styles.link} href="#track">{t.tracking}</a>
        </li>
        <li className={styles.item}>
          <a className={styles.link} href="#about">{t.about}</a>
        </li>
        <li className={styles.item}>
          <a className={styles.link} href="#contacts">{t.contacts}</a>
        </li>
      </ul>
      <button type="button" className={styles.langBtn} onClick={toggleLang}>
        {lang}
        <span className={styles.caret} />
      </button>
    </nav>
  )
}
