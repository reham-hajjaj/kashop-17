import React from 'react';
import Categories from '../../components/Categories/Categories';
import Products from '../../components/Products/Products';
import { UseProducts } from '../../hooks/UseProducts';

export default function Home() {
  const{data}=UseProducts();
  return (
    <>
      <Categories />
      <Products />
    </>
  );
}