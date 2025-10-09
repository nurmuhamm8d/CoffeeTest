import { useState } from 'react';
import { useTranslation } from 'react-i18next';
import { Menu, X } from 'lucide-react';
import styles from './Sidebar.module.css';

export const Sidebar = () => {
  const { t } = useTranslation();
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <button className={styles.mobileToggle} onClick={() => setIsOpen(true)}>
        <Menu size={24} />
      </button>

      <aside className={`${styles.sidebar} ${isOpen ? styles.open : ''}`}>
        <div className={styles.header}>
          <h2 className={styles.logo}>COFFEINO</h2>
          <button className={styles.closeButton} onClick={() => setIsOpen(false)}>
            <X size={24} />
          </button>
        </div>

        <nav className={styles.nav}>
          <a href="/" className={`${styles.navItem} ${styles.active}`}>
            <span className={styles.bullet}>●</span>
            {t('nav.home')}
          </a>
          <a href="/about" className={styles.navItem}>
            <span className={styles.bulletEmpty}>○</span>
            {t('nav.about')}
          </a>
          <a href="/order" className={styles.navItem}>
            <span className={styles.bulletEmpty}>○</span>
            {t('nav.tracking')}
          </a>
          <a href="/contacts" className={styles.navItem}>
            <span className={styles.bulletEmpty}>○</span>
            {t('nav.contacts')}
          </a>
        </nav>
      </aside>

      {isOpen && <div className={styles.overlay} onClick={() => setIsOpen(false)} />}
    </>
  );
};
