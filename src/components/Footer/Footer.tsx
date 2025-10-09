import { Link } from 'react-router-dom';
import { Heart } from 'lucide-react';
import styles from './Footer.module.css';

export const Footer = () => {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        <div className={styles.topSection}>
          <div className={styles.leftColumn}>
            <div className={styles.logo}>COFFEINO</div>

            <div className={styles.infoBlock}>
              <div className={styles.infoTitle}>Доставка:</div>
              <p className={styles.infoText}>
                <img src="/truck-delivery.svg" alt="" className={styles.icon} />
                Осуществляем отправку заказов по Казахстану и в страны СНГ
              </p>
            </div>

            <nav className={styles.navList}>
              <Link to="/" className={styles.navLink}>
                <img src="/Ellipse 2.svg" alt="" className={styles.bulletIcon} />
                Главная
              </Link>
              <Link to="/catalog" className={styles.navLink}>
                <img src="/Ellipse 2.svg" alt="" className={styles.bulletIcon} />
                Каталог
              </Link>
              <Link to="/order" className={styles.navLink}>
                <img src="/Ellipse 2.svg" alt="" className={styles.bulletIcon} />
                Трекинг
              </Link>
              <Link to="/about" className={styles.navLink}>
                <img src="/Ellipse 2.svg" alt="" className={styles.bulletIcon} />
                О нас
              </Link>
              <Link to="/contacts" className={styles.navLink}>
                <img src="/Ellipse 2.svg" alt="" className={styles.bulletIcon} />
                Контакты
              </Link>
            </nav>
          </div>

          <div className={styles.middleColumn}>
            <div className={styles.infoBlock}>
              <div className={styles.infoTitle}>Номер телефона</div>
              <a href="tel:+77473455687" className={styles.contactLink}>
                <img src="/phone.svg" alt="" className={styles.icon} />
                +7 (747) 345 56 87
              </a>
            </div>

            <div className={styles.infoBlock}>
              <a href="https://wa.me/77473455687" className={styles.whatsappButton}>
                <img src="/whatsapp.svg" alt="" className={styles.colorIcon} />
                WhatsApp
              </a>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.infoTitle}>Почта</div>
              <a href="mailto:stwjkd;k3eio@mail.ru" className={styles.contactLink}>
                <img src="/mail.svg" alt="" className={styles.icon} />
                stwjkd;k3eio@mail.ru
              </a>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.infoTitle}>Наши соцсети</div>
              <a href="https://instagram.com" className={styles.socialButton}>
                <img src="/Instagram.svg" alt="" className={styles.colorIcon} />
                Instagram
              </a>
            </div>
          </div>

          <div className={styles.rightColumn}>
            <div className={styles.infoBlock}>
              <div className={styles.infoTitle}>График работы</div>
              <div className={styles.infoText}>
                <img src="/Clock.svg" alt="" className={styles.icon} />
                Пн–Вс 9:00 - 20:00
              </div>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.infoTitle}>Адрес:</div>
              <div className={styles.infoText}>
                <img src="/Location.svg" alt="" className={styles.icon} />
                Макатаева 237
              </div>
            </div>

            <div className={styles.infoBlock}>
              <div className={styles.infoTitle}>Построение маршрута:</div>
              <div className={styles.mapLinks}>
                <a href="#" className={styles.mapItem}>
                  <img src="/2gis.svg" alt="2GIS" className={styles.mapIcon} />
                  <span className={styles.mapLabel}>2GIS</span>
                </a>
                <a href="#" className={styles.mapItem}>
                  <img src="/google.svg" alt="Google" className={styles.mapIcon} />
                  <span className={styles.mapLabel}>Google</span>
                </a>
                <a href="#" className={styles.mapItem}>
                  <img src="/yandex.svg" alt="Yandex" className={styles.mapIcon} />
                  <span className={styles.mapLabel}>Yandex</span>
                </a>
              </div>
            </div>
          </div>
        </div>

        <div className={styles.bottomSection}>
          <div className={styles.legalLinks}>
            <Link to="/privacy" className={styles.legalLink}>Публичная оферта</Link>
            <Link to="/confidentiality" className={styles.legalLink}>Политика конфиденциальности</Link>
          </div>

          <div className={styles.copyrightContainer}>
            2025. © Все права защищены

            Разработано с <Heart size={14} fill="#e74c3c" stroke="none" className={styles.heartIcon} />
          </div>
        </div>
      </div>
    </footer>
  );
};
