'use client'

import { useEffect, useState } from 'react';
import { collection, getDocs, where, doc, query, orderBy, limit } from 'firebase/firestore';
import { ref, getStorage, getDownloadURL } from 'firebase/storage';
import { db } from '@utils/firebase';
import ProductCard from './common/ProductCard';
import './Styles/productlist.css';
import Loading from './common/Loading';
import { QueryConstraint } from 'firebase/firestore';

type Product = {
  id: string;
  name: string;
  Sales_Price: number;
  Eng_Name: string;
  email: string;
  Discount: string | number;
  UUID: string;
  imageUrl?: string;
  imageUrl2?: string;
  Item_ID_Auto: number;
  Item_ID: string;
  Product_Type: string;
  Base_Item_Name: string;
  Base_Item_ID: string;
  Variant_Id: string;
};

type ProductListProps = {
  categories: string[];
  category?: string;
  order: any;
  limit: number;
  type?: string;
  group?: string;
  width?: number;
  isfeatured?: number;
  IsSpcialOffer?: number;
  IsThisWeek?: number;

};

const orgDocId = "20241118-1530-SaluniFashion-ReUp";

const defaultImageUrl = 'https://firebasestorage.googleapis.com/v0/b/freidea-pos-img-saluni/o/20241118-1530-SaluniFashion-ReUp%2FImages%2Fdefault%2Fdefault.png?alt=media&token=1246d87a-6de4-4494-b59b-2965bc18d629';
const storage = getStorage();

async function getImageDownloadURL(imagePath: string): Promise<string> {
  if (!imagePath) {
    console.warn("Image path is missing, using default image.");
    return defaultImageUrl;
  }
  try {
    const imageRef = ref(storage, imagePath);
    return await getDownloadURL(imageRef);
  } catch (error) {
    console.error(`Error getting image download URL for path: ${imagePath}`, error);
    return defaultImageUrl;
  }
}

const ProductList = (props: ProductListProps) => {
  const [products, setProducts] = useState<Product[]>([]);
  const [loading, setLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchProducts = async () => {
      try {
        setLoading(true);

        // Fetch product details
        const itemsRef = collection(doc(db, "organizations", orgDocId), "items");
        const filters: QueryConstraint[] = [
          where("ItemActiveMode", "==", 1),
          // where("Deleted", "==", 0),
          where("IsShowInWebsite", "==", 1),
          // orderBy("Item_ID", "desc"),
          limit(props.limit),
        ];
        if (props.category) {
          filters.push(where("Manufacturer", "==", props.category));
        }

        if (props.type) {
          filters.push(where("Brand", "==", props.type));
        }
        if (props.isfeatured) {
          filters.push(where("IsFeatured", "==", 1));
          filters.push(orderBy("Base_Item_ID" , "desc"))
        }
        if (props.IsSpcialOffer) {
          filters.push(where("IsSpcialOffer", "==", 1))
        }
        if (props.IsThisWeek) {
          filters.push(where("IsThisWeek", "==", 1))
        }
        console.log("item list before filter", itemsRef)
        const itemsQuery = query(itemsRef, ...filters);
        const querySnapshot = await getDocs(itemsQuery);
        const productsArray: Product[] = querySnapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        })) as Product[];
        console.log(productsArray)
        // Fetch images using Promise.all
        const updatedProducts = await Promise.all(
          productsArray.map(async (product) => {
            if (product.Product_Type === 'PRODUCT_WITH_VARIANTS') {
              // console.log("Product with variants:", product.Base_Item_ID);
              const variantRef = collection(doc(db, "organizations", orgDocId), "items", product.Base_Item_ID, "Variants");
              const variantData = await getDocs(variantRef)
              console.log("Variants", variantData)
              const firstVariantDoc = variantData.docs[0];
              const firstVariant = firstVariantDoc.data();
              // console.log("First variant:", firstVariant);
              // console.log("No variants found.");

              const ID = firstVariant.Item_ID_Auto.toString();
              const formattedProductId = ID.replace(/\//g, '_');
              const [imageUrl, imageUrl2] = await Promise.all([
                getImageDownloadURL(`gs://freidea-pos-img-saluni/${orgDocId}/Images/Products/Product_${formattedProductId}.png`),
                getImageDownloadURL(`gs://freidea-pos-img-saluni/${orgDocId}/Images/Products/Product2_${formattedProductId}.png`),]);
              return { ...product, imageUrl, imageUrl2 };

            } else {
              const ID = product.Item_ID_Auto.toString();
              const formattedProductId = ID.replace(/\//g, '_');
              const [imageUrl, imageUrl2] = await Promise.all([
                getImageDownloadURL(`gs://freidea-pos-img-saluni/${orgDocId}/Images/Products/Product_${formattedProductId}.png`),
                getImageDownloadURL(`gs://freidea-pos-img-saluni/${orgDocId}/Images/Products/Product2_${formattedProductId}.png`),
              ]);

              return { ...product, imageUrl, imageUrl2 };
            }
          })
        );

        setProducts(updatedProducts);
      } catch (err) {
        setError("Failed to fetch products");
        console.error(err);
      } finally {
        setLoading(false);
      }
    };

    fetchProducts();
  }, [props.category, props.group, props.limit, props.order, props.type, props.width, props.categories, props.isfeatured, props.IsThisWeek, props.IsSpcialOffer ]);

  if (loading) {
    return <Loading />;
  }

  if (error) {
    return <div>{error}</div>;
  }

  return (
    <div className="card-container">
      {products.map((product) => (
        <ProductCard
          key={product.id}
          Discount={product.Discount || 0}
          Sales_Price={product.Sales_Price}
          Eng_Name={product.Eng_Name}
          Item_Id={product.Item_ID}
          UUID={product.UUID}
          imageUrl={product.imageUrl}
          imageUrl2={product.imageUrl2}
          width={200}
          height={200}
          Product_Type={product.Product_Type}
          Base_Item_Name={product.Base_Item_Name}
          Base_Item_ID={product.Base_Item_ID}
        />
      ))}
    </div>
  );
};

export default ProductList;
