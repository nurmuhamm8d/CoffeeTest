import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'
import LanguageDetector from 'i18next-browser-languagedetector'

const resources = {
  ru: {
    translation: {
      header: {
        home: 'Главная',
        catalog: 'Каталог',
        tracking: 'Трекинг',
        about: 'О нас',
        contacts: 'Контакты'
      },
      catalog: {
        title: 'Каталог товаров'
      },
      cart: {
        title: 'Корзина',
        clear: 'Очистить',
        total: 'Итого к оплате',
        checkout: 'Оформить заказ',
        inStock: 'осталось {{count}} шт на складе',
        notAvailable: 'Нет в наличии'
      },
      product: {
        new: 'НОВИНКА',
        article: 'Артикул',
        type: 'Тип',
        roasting: 'Обжарка',
        form: 'Форма',
        composition: 'Состав',
        volume: 'Объём',
        originCountry: 'Страна происхождения',
        manufacturerCountry: 'Страна производитель',
        coffee: 'Кофе',
        beans: 'Зёрна',
        arabica: 'Арабика 100%',
        southAmerica: 'Южная Америка',
        mexico: 'Мексика'
      },
      footer: {
        delivery: 'Доставка:',
        deliveryText: 'Осуществляем отправку заказов по Казахстану и в страны СНГ',
        phone: 'Номер телефона',
        email: 'Почта',
        socials: 'Наши соцсети',
        schedule: 'График работы',
        scheduleTime: 'Пн–Вс 9:00 - 20:00',
        address: 'Адрес:',
        addressText: 'Макатаева 237',
        route: 'Построение маршрута:',
        publicOffer: 'Публичная оферта',
        privacy: 'Политика конфиденциальности',
        copyright: '2025. © Все права защищены',
        madeWith: 'Разработано с'
      }
    }
  },
  en: {
    translation: {
      header: {
        home: 'Home',
        catalog: 'Catalog',
        tracking: 'Tracking',
        about: 'About',
        contacts: 'Contacts'
      },
      catalog: {
        title: 'Product catalog'
      },
      cart: {
        title: 'Cart',
        clear: 'Clear',
        total: 'Total to pay',
        checkout: 'Checkout',
        inStock: '{{count}} items left in stock',
        notAvailable: 'Not available'
      },
      product: {
        new: 'NEW',
        article: 'Article',
        type: 'Type',
        roasting: 'Roasting',
        form: 'Form',
        composition: 'Composition',
        volume: 'Volume',
        originCountry: 'Origin country',
        manufacturerCountry: 'Manufacturer',
        coffee: 'Coffee',
        beans: 'Beans',
        arabica: 'Arabica 100%',
        southAmerica: 'South America',
        mexico: 'Mexico'
      },
      footer: {
        delivery: 'Delivery:',
        deliveryText: 'We ship orders to Kazakhstan and CIS countries',
        phone: 'Phone number',
        email: 'Email',
        socials: 'Our social media',
        schedule: 'Working hours',
        scheduleTime: 'Mon–Sun 9:00 AM - 8:00 PM',
        address: 'Address:',
        addressText: 'Makataeva 237',
        route: 'Get directions:',
        publicOffer: 'Public offer',
        privacy: 'Privacy policy',
        copyright: '2025. © All rights reserved',
        madeWith: 'Made with'
      }
    }
  }
}

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: 'ru',
    detection: {
      order: ['localStorage', 'navigator'],
      caches: ['localStorage']
    },
    interpolation: {
      escapeValue: false
    }
  })

export default i18n