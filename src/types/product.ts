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
    form: string;
    composition: string;
    volume: string;
    originCountry: string;
    manufacturerCountry: string;
  };
  inStock: boolean;
  stock?: number;
}

export interface CartItem {
  id: string;
  title: string;
  image: string;
  price: number;
  quantity: number;
  weight: string;
  articleNumber: string;
  inStock: boolean;
  stock?: number;
}