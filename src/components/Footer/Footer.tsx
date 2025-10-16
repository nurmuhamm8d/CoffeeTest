import { Link } from 'react-router-dom'
import { useTranslation } from 'react-i18next'
import s from './Footer.module.css'


export const Footer = () => {
  const { t } = useTranslation()

  return (
    <footer className={s.footer}>
      <div className={s.brownSection}>
        <div className={s.container}>
          <div className={s.topSection}>
            <div className={s.leftColumn}>
              <div className={s.logo}>COFFEINO</div>

              <div className={s.deliveryBlock}>
                <div className={s.deliveryLabel}>{t('footer.delivery')}</div>
                <div className={s.deliveryText}>
                  <img src="/truck-delivery.svg" alt="" className={s.icon} />
                  {t('footer.deliveryText')}
                </div>
              </div>

              <div className={s.navBlock}>
                <img src="/Seed.svg" alt="" className={s.seedIcon} />
                <nav className={s.navList}>
                  <Link to="/" className={s.navLink}>{t('header.home')}</Link>
                  <Link to="/catalog" className={s.navLink}>{t('header.catalog')}</Link>
                  <Link to="/order" className={s.navLink}>{t('header.tracking')}</Link>
                  <Link to="/about" className={s.navLink}>{t('header.about')}</Link>
                  <Link to="/contacts" className={s.navLink}>{t('header.contacts')}</Link>
                </nav>
              </div>
            </div>

            <div className={s.middleColumn}>
              <div className={s.contactBlock}>
                <div className={s.contactLabel}>{t('footer.phone')}</div>
                <a href="tel:+77473455687" className={s.contactLink}>
                  <img src="/phone.svg" alt="" className={s.icon} />
                  +7 (747) 345 56 87
                </a>
              </div>

              <div className={s.buttonBlock}>
                <a
                  href="https://wa.me/77473455687"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.socialBtn}
                >
                  <img src="/whatsapp.svg" alt="" className={s.colorIcon} />
                  WhatsApp
                </a>
              </div>

              <div className={s.contactBlock}>
                <div className={s.contactLabel}>{t('footer.email')}</div>
                <a href="mailto:stwjkd;k3eio@mail.ru" className={s.contactLink}>
                  <img src="/mail.svg" alt="" className={s.icon} />
                  stwjkd;k3eio@mail.ru
                </a>
              </div>

              <div className={s.contactBlock}>
                <div className={s.contactLabel}>{t('footer.socials')}</div>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className={s.socialBtn}
                >
                  <img src="/Instagram.svg" alt="" className={s.colorIcon} />
                  Instagram
                </a>
              </div>
            </div>

            <div className={s.rightColumn}>
              <div className={s.scheduleBlock}>
                <div className={s.scheduleLabel}>{t('footer.schedule')}</div>
                <div className={s.scheduleText}>
                  <img src="/Clock.svg" alt="" className={s.icon} />
                  {t('footer.scheduleTime')}
                </div>
              </div>

              <div className={s.addressBlock}>
                <div className={s.addressLabel}>{t('footer.address')}</div>
                <div className={s.addressText}>
                  <img src="/Location.svg" alt="" className={s.icon} />
                  {t('footer.addressText')}
                </div>
              </div>

              <div className={s.mapBlock}>
                <div className={s.mapTitle}>{t('footer.route')}</div>
                <div className={s.mapRow}>
                  <a href="#" target="_blank" rel="noopener noreferrer" className={s.mapItem}>
                    <img src="/2gis.svg" alt="" className={s.mapIcon} />
                    <span className={s.mapLabel}>2GIS</span>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className={s.mapItem}>
                    <img src="/google.svg" alt="" className={s.mapIcon} />
                    <span className={s.mapLabel}>Google</span>
                  </a>
                  <a href="#" target="_blank" rel="noopener noreferrer" className={s.mapItem}>
                    <img src="/yandex.svg" alt="" className={s.mapIcon} />
                    <span className={s.mapLabel}>Yandex</span>
                  </a>
                </div>
              </div>
            </div>
          </div>

          <div className={s.divider} />

          <div className={s.legalRow}>
            <Link to="/privacy" className={s.legalLink}>{t('footer.publicOffer')}</Link>
            <Link to="/confidentiality" className={s.legalLink}>{t('footer.privacy')}</Link>
          </div>
        </div>
      </div>

      <div className={s.whiteSection}>
        <div className={s.copyrightBlock}>
          <div className={s.copyright}>{t('footer.copyright')}</div>
          <div className={s.madeWith}>
            {t('footer.madeWith')}
            <div className={s.heart}>❤</div>
          </div>
        </div>
      </div>
    </footer>
  )
}