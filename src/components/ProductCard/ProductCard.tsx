import { useDispatch, useSelector } from 'react-redux';
import { useTranslation } from 'react-i18next';
import styles from './ProductCard.module.css';
import { addItem, removeItem, selectItemQuantity } from '../../store/slices/cartSlice';
import type { RootState } from '../../store/store';

type L = string | number | { ru?: string | number; en?: string | number } | null | undefined;

function tval(x: L | undefined, lang: 'ru' | 'en', fb: string): string {
  if (x == null) return fb;
  if (typeof x === 'string' || typeof x === 'number') return String(x);
  const v = lang === 'en' ? (x as any).en : (x as any).ru;
  return typeof v === 'string' || typeof v === 'number' ? String(v) : fb;
}

type P = {
  id: string;
  sku?: L;
  title?: L;
  description?: L;
  image?: string;
  type?: L;
  form?: L;
  composition?: L;
  volume?: L;
  origin?: L;
  manufacturer?: L;
  price?: number;
};

export default function ProductCard({ product }: { product: P }) {
  const { i18n } = useTranslation();
  const lang = i18n.language === 'en' ? 'en' : 'ru';
  const dispatch = useDispatch();
  const qty = useSelector((state: RootState) => selectItemQuantity(state, product.id));

  const sku = tval(product.sku, lang, '564-65А');
  const title = tval(product.title, lang, 'Кофе 1');
  const desc = tval(product.description, lang, '');
  const type = tval(product.type, lang, 'Кофе');
  const form = tval(product.form, lang, 'Зёрна');
  const composition = tval(product.composition, lang, 'Арабика 100%');
  const volume = tval(product.volume, lang, '500g');
  const price = product.price ?? 23650;
  const addLabel = lang === 'en' ? 'Add to cart' : 'Добавить в корзину';

  const onAdd = () => dispatch(addItem({
    id: product.id,
    title: title,
    image: product.image || '/coffee.png',
    price: price,
    weight: volume,
    articleNumber: sku,
    inStock: true
  }));
  const onRemoveAll = () => dispatch(removeItem({ id: product.id }));

  return (
    <>
      <article className={styles.card}>
        <div className={styles.badge}>НОВИНКА</div>

        <div className={styles.left}>
          <div className={styles.productImgBox}>
            <img className={styles.productImg} src={product.image || '/coffee.png'} alt="" />
          </div>
        </div>

        <div className={styles.right}>
          <div className={styles.info}>
            <div className={styles.sku}>Артикул: {sku}</div>
            <div className={styles.title}>{title}</div>
          </div>

          <div className={styles.gramsRow}>
            <div className={`${styles.gramBtn} ${styles.gram500}`}>500g (1)</div>
            <div className={`${styles.gramBtn} ${styles.gram200}`}>200g</div>
            <div className={`${styles.gramBtn} ${styles.gram1000}`}>1000g</div>
          </div>

          <div className={styles.specBlock}>
            <div className={styles.specRow}><div className={styles.specLabel}>Тип:</div><div className={styles.specValue}>{type}</div></div>
            <div className={styles.specRow}>
              <div className={styles.specLabel}>Обжарка:</div>
              <div className={styles.roast}>
                <img className={styles.bean} src="/bean.svg" alt="" />
                <img className={styles.bean} src="/bean.svg" alt="" />
                <img className={styles.bean} src="/bean.svg" alt="" />
                <img className={styles.bean} src="/bean.svg" alt="" style={{ opacity: 0.25 }} />
                <img className={styles.bean} src="/bean.svg" alt="" style={{ opacity: 0.25 }} />
              </div>
            </div>
            <div className={styles.specRow}><div className={styles.specLabel}>Форма:</div><div className={styles.specValue}>{form}</div></div>
            <div className={styles.specRow}><div className={styles.specLabel}>Состав:</div><div className={styles.specValue}>{composition}</div></div>
            <div className={styles.specRow}><div className={styles.specLabel}>Объём:</div><div className={styles.specValue}>{volume}</div></div>
          </div>

          <div className={styles.desc}>{desc}</div>

          <div className={styles.priceRow}>
            <div className={styles.price}>{price.toLocaleString('ru-RU')}₸</div>
            <div className={styles.controls}>
              <div className={styles.ctrlGroup}>
                <button className={styles.trashBtn} onClick={onRemoveAll}>
                  <img className={styles.trashIcon} src="/trash-can-outline.svg" alt="" />
                </button>
                <div className={styles.qtyBox}>{qty}</div>
                <button className={styles.plusBtn} onClick={onAdd}>+</button>
              </div>
            </div>
          </div>
        </div>
      </article>

      <article className="card-392">
        <div className="left-392">
          <div className="imgBox-392">
            <img className="img-392" src={product.image || '/coffee.png'} alt="" />
          </div>
          <div className="badge-8">НОВИНКА</div>
        </div>

        <div className="weightRow-392">
          <div className="weightChip-m">500g</div>
        </div>

        <div className="meta-392">
          <div className="sku-392">Артикул: {sku}</div>
          <div className="title-392">{title}</div>

          <div className="specWrap-392">
            <div className="specLeft-392">
              <div className="specLabel-392">Тип:</div>
              <div className="specLabel-392">Обжарка:</div>
              <div className="specLabel-392">Форма:</div>
              <div className="specLabel-392">Состав:</div>
              <div className="specLabel-392">Объём:</div>
            </div>
            <div className="specRight-392">
              <div className="specVal-392">{type}</div>
              <div className="roastRow-392">
                <img className="beanIcon-392" src="/bean.svg" alt="" />
                <img className="beanIcon-392" src="/bean.svg" alt="" />
                <img className="beanIcon-392" src="/bean.svg" alt="" />
                <img className="beanIcon-392" src="/bean.svg" alt="" style={{ opacity: 0.25 }} />
                <img className="beanIcon-392" src="/bean.svg" alt="" style={{ opacity: 0.25 }} />
              </div>
              <div className="specVal-392">{form}</div>
              <div className="specVal-392">{composition}</div>
              <div className="specVal-392">{volume}</div>
            </div>
          </div>

          <p className="desc-392">{desc}</p>
          <button className="moreRow-392" type="button">
            <span className="moreText-392">Подробнее</span>
            <img className="moreIcon-392" src="/ArrDown.svg" alt="" />
          </button>

          <div className="bottom-392">
            <div className="price-392">{price.toLocaleString('ru-RU')}₸</div>
            <button className="ctaAdd-m" onClick={onAdd}>
              <img className="ctaIcon-m" src="/SuperCart.svg" alt="" />
              <span className="ctaText-m">{addLabel}</span>
            </button>
          </div>
        </div>
      </article>
    </>
  );
}
