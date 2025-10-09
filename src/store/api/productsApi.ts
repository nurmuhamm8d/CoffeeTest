import { createApi, fakeBaseQuery } from '@reduxjs/toolkit/query/react';
import { Product } from '../../types/product';
import productsData from '../../data/products.json';

export const productsApi = createApi({
  reducerPath: 'productsApi',
  baseQuery: fakeBaseQuery(),
  endpoints: (builder) => ({
    getProducts: builder.query<Product[], void>({
      queryFn: () => {
        return { data: productsData as Product[] };
      },
    }),
    getProductById: builder.query<Product | undefined, string>({
      queryFn: (id) => {
        const product = productsData.find((p) => p.id === id);
        return product ? { data: product as Product } : { error: { status: 404, data: 'Not found' } };
      },
    }),
  }),
});

export const { useGetProductsQuery, useGetProductByIdQuery } = productsApi;
