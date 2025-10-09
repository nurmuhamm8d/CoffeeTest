import { useState } from 'react';
import { Link } from 'react-router-dom';
import { useTranslation } from 'react-i18next';
import styles from './Header.module.css';

interface HeaderProps {
  onCartClick: () => void;
}

export const Header = ({ onCartClick }: HeaderProps) => {
  const { t, i18n } = useTranslation();
  const [language, setLanguage] = useState(i18n.language === 'en' ? 'ENG' : 'RUS');

  const toggleLanguage = () => {
    const newLang = i18n.language === 'en' ? 'ru' : 'en';
    i18n.changeLanguage(newLang);
    setLanguage(newLang === 'en' ? 'ENG' : 'RUS');
  };

  return (
    <header className={styles.header}>
      <div className={styles.container}>
        <Link to="/" className={styles.logo}>
          COFFEINO
        </Link>
        <nav className={styles.nav}>
          <Link to="/" className={styles.navLink}>
            {t('nav.home')}
          </Link>
          <Link to="/catalog" className={styles.navLink}>
            {t('nav.catalog')}
          </Link>
          <Link to="/order" className={styles.navLink}>
            {t('nav.tracking')}
          </Link>
          <Link to="/about" className={styles.navLink}>
            {t('nav.about')}
          </Link>
          <Link to="/contacts" className={styles.navLink}>
            {t('nav.contacts')}
          </Link>
          <span className={styles.langSelector} onClick={toggleLanguage}>
            {language}
          </span>
        </nav>
      </div>
    </header>
  );
};
