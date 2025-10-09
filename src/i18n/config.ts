import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

const resources = {
  ru: {
    translation: {
      nav: {
        home: 'Главная',
        catalog: 'Каталог',
        tracking: 'Поиск заказа',
        about: 'О нас',
        contacts: 'Контакты'
      },
      footer: {
        delivery: 'Доставка:',
        deliveryText: 'Осуществляем отправку заказов по Казахстану и в страны СНГ',
        workingHours: 'График работы',
        schedule: 'Пн–Вс 9:00 - 20:00',
        address: 'Адрес:',
        addressText: 'Макатаева 237',
        routeBuilding: 'Построение маршрута:',
        phone: 'Номер телефона',
        email: 'Почта',
        socialNetworks: 'Наши соцсети',
        publicOffer: 'Публичная оферта',
        privacyPolicy: 'Политика конфиденциальности',
        copyright: '2025. © Все права защищены',
        madeWith: 'Разработано с'
      },
      product: {
        new: 'НОВИНКА',
        addToCart: 'Добавить в корзину',
        article: 'Артикул:',
        type: 'Тип',
        roasting: 'Обжарка',
        form: 'Форма',
        composition: 'Состав',
        volume: 'Объем',
        processing: 'Обработка',
        acidity: 'Кислотность',
        bitterness: 'Горчинка',
        country: 'Страна производитель',
        region: 'Региональная принадлежность',
        packaging: 'Упаковка',
        more: 'Подробнее'
      },
      cart: {
        title: 'Корзина',
        empty: 'Корзина пуста',
        total: 'Итого к оплате',
        checkout: 'Оформить заказ',
        remove: 'Удалить',
        clear: 'Очистить'
      },
      catalog: {
        title: 'Каталог товаров'
      }
    }
  },
  en: {
    translation: {
      nav: {
        home: 'Home',
        catalog: 'Catalog',
        tracking: 'Order Tracking',
        about: 'About Us',
        contacts: 'Contacts'
      },
      footer: {
        delivery: 'Delivery:',
        deliveryText: 'We ship orders to Kazakhstan and CIS countries',
        workingHours: 'Working Hours',
        schedule: 'Mon–Sun 9:00 - 20:00',
        address: 'Address:',
        addressText: 'Makataeva 237',
        routeBuilding: 'Route Building:',
        phone: 'Phone Number',
        email: 'Email',
        socialNetworks: 'Our Social Networks',
        publicOffer: 'Public Offer',
        privacyPolicy: 'Privacy Policy',
        copyright: '2025. © All rights reserved',
        madeWith: 'Made with'
      },
      product: {
        new: 'NEW',
        addToCart: 'Add to Cart',
        article: 'Article:',
        type: 'Type',
        roasting: 'Roasting',
        form: 'Form',
        composition: 'Composition',
        volume: 'Volume',
        processing: 'Processing',
        acidity: 'Acidity',
        bitterness: 'Bitterness',
        country: 'Country',
        region: 'Region',
        packaging: 'Packaging',
        more: 'Read More'
      },
      cart: {
        title: 'Cart',
        empty: 'Cart is empty',
        total: 'Total',
        checkout: 'Checkout',
        remove: 'Remove',
        clear: 'Clear'
      },
      catalog: {
        title: 'Product Catalog'
      }
    }
  }
};

i18n
  .use(initReactI18next)
  .init({
    resources,
    lng: 'ru',
    fallbackLng: 'ru',
    interpolation: {
      escapeValue: false
    }
  });

export default i18n;
