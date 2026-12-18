import React from 'react';
import Categories from '../../components/Categories/Categories';
import Products from '../../components/Products/Products';
import { UseProducts } from '../../hooks/UseProducts';
import Hero from '../../components/hero/Hero';
import Category from '../../components/category/Category';
import SignatureEssentials from '../../components/signatureEssentials/SignatureEssentials';
import Services from '../../components/services/Services';
import FeaturedBundle from '../../components/FeaturedBundle/FeaturedBundle';
import Newsletter from '../../components/newsletter/Newsletter';
export default function Home() {
  
  const{data}=UseProducts();
  return (
    <>
    <Hero/>
      <Categories />
   < Category/>
< SignatureEssentials/>
    
      <Products />
      <Services/>
      <FeaturedBundle />
      < Newsletter/>
    </>
  );
}