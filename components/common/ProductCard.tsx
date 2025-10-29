'use client'
import { useRouter } from 'next/navigation'
import React from "react";
// import product from "../../assests/images/product13.13.jpg"; testing image
import Image from "next/image";
import "../Styles/productlist.css";
import { formatPrice } from "@utils/price";
import {formatProductName} from "@utils/product_name_format";
import { useState } from 'react';


const ProductCard = ({ UUID, imageUrl, height, width, Eng_Name, Discount, Sales_Price, imageUrl2 ,Product_Type,Base_Item_Name,Base_Item_ID, Item_Id}) => {
  const [currentImageUrl, setCurrentImageUrl] = useState(imageUrl);
  const router = useRouter();

  const handleMouseOver = () => {
    setCurrentImageUrl(imageUrl2);
  };

  const handleMouseOut = () => {
    setCurrentImageUrl(imageUrl);
  };
  
  const ID = Base_Item_ID.toString();
  const formattedProductId = ID.replace(/\//g, '_');
  
  // Convert discount to number and ensure it's valid
  const discountValue = Number(Discount) || 0;
  const hasDiscount = discountValue > 0;
  
  if (Product_Type == 'PRODUCT_WITH_VARIANTS') {
    return (
      <div className="custom-card" onClick={() => router.push(`/product/variant/${Base_Item_ID}`)}>
        <figure onMouseOver={handleMouseOver} onMouseOut={handleMouseOut}>
          <Image src={currentImageUrl} alt="product image" priority={false} loading="lazy" height='700'
                 width='700'/>
        </figure>
        <div className="custom-card-body">
          <h2 className="custom-card-title">
            [{Base_Item_ID}]  - {Base_Item_Name}
          </h2>
          {hasDiscount ? (
            <>
              <p className="custom-card-sale-price line-through">{formatPrice(Sales_Price)}</p>
              <p className="custom-card-real-price">{formatPrice(Sales_Price - discountValue)}</p>
            </>
          ) : (
            <>
              <p className="custom-card-real-price">{formatPrice(Sales_Price)}</p>
            </>
          )}
        </div>
      </div>
    );
  } else {
    return (
      <div className="custom-card" onClick={() => router.push(`/product/${UUID}`)}>
        <figure onMouseOver={handleMouseOver} onMouseOut={handleMouseOut}>
          <Image src={currentImageUrl} alt="product image" priority={false} loading="lazy" height='700'
                 width='700'/>
        </figure>
        <div className="custom-card-body">
          <h2 className="custom-card-title">
            [{Base_Item_ID}] -  {formatProductName(Base_Item_Name)}
          </h2>
          {hasDiscount ? (
            <>
              <p className="custom-card-sale-price line-through">{formatPrice(Sales_Price)}</p>
              <p className="custom-card-real-price">{formatPrice(Sales_Price - discountValue)}</p>
            </>
          ) : (
            <>
              <p className="custom-card-real-price">{formatPrice(Sales_Price)}</p>
            </>
          )}
        </div>
      </div>
    );
  }
};

export default ProductCard;