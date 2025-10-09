export interface Product {
  id: string;
  name: {
    ru: string;
    en: string;
  };
  weight: string;
  price: number;
  isNew: boolean;
  image: string;
  description: {
    ru: string;
    en: string;
  };
  articleNumber: string;
  specifications: {
    type: string;
    roasting: string;
    processing: string;
    grinding: string;
    acidity: string;
    bitterness: string;
    country: string;
    regionFlavor: string;
    packaging: string;
  };
}

export interface CartItem {
  productId: string;
  quantity: number;
}
