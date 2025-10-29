'use client';
import { useEffect, useState } from 'react';
import { useRouter } from 'next/navigation';
import { doc, collection, getDocs, query, where, orderBy, getDoc } from 'firebase/firestore';
import { db } from '@utils/firebase';
import Image from 'next/image';
import { formatPrice } from '@utils/price';
import { ref, getStorage, getDownloadURL } from 'firebase/storage';
import ProductDetailsLoading from './common/ProductDetailsLoading';
import { Heart } from 'lucide-react';
import Reviews from './Reviews';
import { getColorName } from '@utils/colorIdentifier';

const orgDocId = "20241118-1530-SaluniFashion-ReUp";
const storage = getStorage();

type ProductDetailsProps = {
  productId: string;
};

type Product = {
  Item_Name: string;
  description: string;
  Sales_Price: number;
  id: string;
  Item_ID: string;
  quantity: number;
  Cat_Name: string;
  src: string;
  UUID: string;
  imageUrl?: string;
  imageUrl2?: string;
  imageUrl3?: string;
  imageUrl4?: string;
  sizeChart?: string;
  Remark: string;
  Item_ID_Auto: number;
  colorCodes: string;
  colorNames: string;
  color: string;
  code: string;
  Product_Type: string;
  Base_Item_ID: string;
  Discount?: string | number;
};

type ColorCodes = {
  code: string;
  color: string;
  url: string;
  product: string;
};

type SizeCodes = {
  size: string;
  product: string;
};

interface Variant {
  id: string;
  Item_Id_Auto: string;
  images: string[];
  color: string;
  size: string;
  Sales_Price: number;

  [key: string]: any;
}

const defaultImageUrl = 'https://firebasestorage.googleapis.com/v0/b/freidea-pos-img-saluni/o/20241118-1530-SaluniFashion-ReUp%2FImages%2Fdefault%2Fdefault.png?alt=media&token=1246d87a-6de4-4494-b59b-2965bc18d629';

async function getImageDownloadURL(serverPath: string): Promise<string> {
  if (!serverPath) {
    console.warn("Image path is missing, using default image.");
    return defaultImageUrl;
  }

  // If it's already a full URL, return it
  if (serverPath.startsWith('http://') || serverPath.startsWith('https://')) {
    return serverPath;
  }

  try {
    const imageRef = ref(storage, serverPath);
    return await getDownloadURL(imageRef);
  } catch (error) {
    console.error(`Error getting image download URL for path: ${serverPath}`, error);
    return defaultImageUrl;
  }
}

const VariantDetails = ({ productId }: ProductDetailsProps) => {
  const [product, setProduct] = useState<Product | null>(null);
  const [activeTab, setActiveTab] = useState<"description" | "sizeChart">("description");
  const [mainImage, setMainImage] = useState<string>(defaultImageUrl);
  const [size, setSize] = useState('');
  const [color, setColor] = useState('');
  const [thumsizechart, setSizechart] = useState<string>('');
  const [colorNamesArray, setColorNamesArray] = useState<ColorCodes[]>([]);
  const [sizeNamesArray, setSizeNamesArray] = useState<SizeCodes[]>([]);
  const [variants, setVariants] = useState<Variant[]>([]);
  const [selectedVariant, setSelectedVariant] = useState<Variant | null>(null);
  const [subImages, setSubImages] = useState<string[]>([]);
  const [warningMessage, setWarningMessage] = useState(false);
  const [availableQuantity, setAvailableQuantity] = useState(0);

  const router = useRouter();

  useEffect(() => {
    const fetchProduct = async () => {
      try {
        const itemsCollectionRef = collection(doc(db, "organizations", orgDocId), "items");

        const productQuery = query(
          itemsCollectionRef,
          where("Base_Item_ID", "==", productId),
          where("IsShowInWebsite", "==", 1),
          // where("Deleted", "==", 0)
        );

        const querySnapshot = await getDocs(productQuery);

        if (querySnapshot.empty) {
          console.error("Product not found");
          return;
        }

        const productDoc = querySnapshot.docs[0];
        const productData = productDoc.data() as Product;
        const product_type = productData.Product_Type;

        if (product_type === "PRODUCT_WITH_VARIANTS") {
          const productIdForVariants = productData.Base_Item_ID;

          try {
            const variantsCollectionRef = collection(
              db, "organizations", orgDocId, "items", productIdForVariants, "Variants"
            );
            const variantsQuery = query(variantsCollectionRef, where("Deleted", "==", 0));

            const querySnapshot = await getDocs(variantsQuery);

            const variantsPromises = querySnapshot.docs.map(async (doc) => {
              const variantData = doc.data();
              const variantIdForImages = variantData.Item_ID_Auto;

              if (!variantIdForImages) {
                console.warn("Variant missing Item_Id_Auto:", doc.id);
                return null;
              }

              // images collection
              const ImageRef = collection(db, "organizations", orgDocId, "image_files");
              const ImageQuery = query(
                ImageRef,
                where("Item_AutoID", "==", variantIdForImages),
                where("ImgSection", "==", "ITEM_IMAGE"),
                orderBy("ImgNo", "asc")
              );

              try {
                const imageSnapshot = await getDocs(ImageQuery);
                const images = await Promise.all(
                  imageSnapshot.docs.map(async (imgDoc) => {
                    const serverPath = imgDoc.data().Server_Path;
                    return await getImageDownloadURL(serverPath);
                  })
                );
                return { id: doc.id, ...variantData, images };
              } catch (error) {
                console.error("Error fetching images for variant:", doc.id, error);
                return { id: doc.id, ...variantData, images: [defaultImageUrl] };
              }
            });

            const resolvedVariants = await Promise.all(variantsPromises);
            const validVariants = resolvedVariants.filter(v => v !== null) as Variant[];
            setVariants(validVariants);

            if (validVariants.length > 0) {
              // Build size and color options
              const sizeOptions = validVariants.map(variant => ({
                size: variant.colorSize,
                product: variant.Base_Product_ID
              }));

              setSizeNamesArray(sizeOptions);

              const colorOptions = validVariants.map(variant => ({
                code: variant.colorCodes || "Unknown",
                product: variant.Base_Item_ID,
                color: variant.colorNames || "Unknown",
                url: variant.images[0] || defaultImageUrl,
              }));
              setColorNamesArray(colorOptions);

              // Auto-select size "Small" and first color
              let defaultSize = "Small";
              let foundSize = sizeOptions.find(opt => opt.size === defaultSize);
              if (!foundSize && sizeOptions.length > 0) {
                defaultSize = sizeOptions[0].size;
              }
              let defaultColor = colorOptions.length > 0 ? colorOptions[0].color : "";

              setSize(''); // Do not auto-select size
              setColor(defaultColor);

              // Find matching variant for default color only
              const matchingVariant = validVariants.find(v =>
                v.colorNames === defaultColor
              );

              if (matchingVariant) {
                handleVariantClick(matchingVariant);
              } else {
                // Fallback to first variant
                const firstVariant = validVariants[0];
                setSelectedVariant(firstVariant);
                setProduct({
                  ...productData,
                  ...firstVariant,
                });
                setMainImage(firstVariant.images[0] || defaultImageUrl);
              }
            }
          } catch (error) {
            console.error("Error fetching variants and images:", error);
          }
        }
      } catch (error) {
        console.error("Error fetching product or images:", error);
      }
    };

    fetchProduct();
  }, [productId, router]);

  const handleVariantClick = async (variant: Variant) => {
    setSelectedVariant(variant);
    setProduct((prevProduct) => ({
      ...prevProduct!,
      ...variant,
    }));

    // Fetch stock for the selected variant
    const productsStockRef = collection(db, "organizations", orgDocId, "products_stock_management");
    const q = query(productsStockRef, where("Product_ID", "==", variant.Item_ID));
    const querySnapshot = await getDocs(q);

    let availableQuantity = 0;
    if (!querySnapshot.empty) {
      const productDoc = querySnapshot.docs[0];
      const productData = productDoc.data();
      availableQuantity = productData?.Available_Qty || 0;
      setAvailableQuantity(availableQuantity);
    } else {
      setAvailableQuantity(0);
    }

    // Image selection logic
    let imagesToShow = Array.isArray(variant.images) && variant.images.length > 0
      ? variant.images.filter(img => !!img)
      : [];

    // If no images for selected color/size, show only default image
    if (!imagesToShow || imagesToShow.length === 0) {
      imagesToShow = [defaultImageUrl];
    }

    setMainImage(imagesToShow[0]);
    setSubImages(imagesToShow);
    setSize(variant.colorSize || '');
    setColor(variant.colorNames || '');
  };

  // Update: Always fetch stock when size or color changes
  const handleSizeClick = (selectedSize: string) => {
    setSize(selectedSize);
    setAvailableQuantity(0); // Reset before searching
    let matchingVariant: Variant | null = null;
    if (color) {
      const foundVariant = variants.find(v =>
        v.colorSize === selectedSize && v.colorNames === color
      );
      matchingVariant = foundVariant || null;
    }
    if (matchingVariant) {
      handleVariantClick(matchingVariant);
    }
    // Do not change image if no matching variant, just update stock via handleVariantClick
  };

  // Only change image when color changes, reset size
  const handleColorClick = (selectedColor: string) => {
    setColor(selectedColor);
    setSize(''); // Reset size when color changes
    setAvailableQuantity(0); // Reset before searching
    const foundVariant = variants.find(v => v.colorNames === selectedColor);
    let matchingVariant: Variant | null = foundVariant || null;
    if (matchingVariant) {
      handleVariantClick(matchingVariant);
    } else {
      // Show default image if no images for selected color
      setSelectedVariant(null);
      setAvailableQuantity(0);
      setMainImage(defaultImageUrl);
      setSubImages([defaultImageUrl]);
    }
  };

  if (!product) {
    return <ProductDetailsLoading />;
  }

  const addToCart = (product: Product) => {
    if (size && color && availableQuantity > 0) {
      let existingItems = localStorage.getItem('Items');
      let itemsArray;

      try {
        itemsArray = existingItems ? JSON.parse(existingItems) : [];
      } catch (error) {
        console.error("Error parsing existing items from localStorage", error);
        itemsArray = [];
      }

      if (!Array.isArray(itemsArray)) {
        itemsArray = [];
      }

      const productIndex = itemsArray.findIndex(item => item.UUID === product.UUID);

      if (productIndex > -1) {
        itemsArray[productIndex].quantity += 1;
        itemsArray[productIndex].selectedsize = size;
        itemsArray[productIndex].selectedcolor = color;
      } else {
        itemsArray.push({ ...product, quantity: 1, selectedsize: size, selectedcolor: color });
      }

      localStorage.setItem('Items', JSON.stringify(itemsArray));
      router.push('/product/cart');
    } else {
      setWarningMessage(true);
      setTimeout(() => setWarningMessage(false), 3000);

    }


  };

  const addToWishList = (product: Product) => {
    let existingItems = localStorage.getItem('wishlist');
    let itemsArray;

    try {
      itemsArray = existingItems ? JSON.parse(existingItems) : [];
    } catch (error) {
      console.error("Error parsing existing items from localStorage", error);
      itemsArray = [];
    }

    if (!Array.isArray(itemsArray)) {
      itemsArray = [];
    }

    const productIndex = itemsArray.findIndex(item => item.UUID === product.UUID);

    if (productIndex > -1) {
      itemsArray[productIndex].quantity += 1;
      itemsArray[productIndex].selectedsize = size;
      itemsArray[productIndex].selectedcolor = color;
    } else {
      itemsArray.push({ ...product, quantity: 1, selectedsize: size, selectedcolor: color });
    }

    localStorage.setItem('wishlist', JSON.stringify(itemsArray));
  };
  if (warningMessage) {
    return (
      <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-30 backdrop-blur-sm p-4">
        <div className="w-full max-w-md">
          <div className="bg-white rounded-xl shadow-2xl border-4 border-gray-500 overflow-hidden animate-bounce">
            <div className="bg-gray-600 p-4 sm:p-6 flex flex-col sm:flex-row items-center space-y-4 sm:space-y-0 sm:space-x-4">
              <div className="bg-white text-gray-600 rounded-full p-3 shrink-0">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  className="h-8 w-8"
                  fill="none"
                  viewBox="0 0 24 24"
                  stroke="currentColor"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M18.364 5.636l-3.536 3.536m0 5.656l3.536 3.536M5.636 5.636l3.536 3.536m0 5.656l-3.536 3.536"
                  />
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="2"
                    d="M12 22c5.523 0 10-4.477 10-10S17.523 2 12 2 2 6.477 2 12s4.477 10 10 10z"
                  />
                </svg>
              </div>
              <div className="text-white text-center sm:text-left">
                <h3 className="text-lg sm:text-xl font-bold mb-1">Out of Stock</h3>
                <p className="text-xs sm:text-sm opacity-90">
                  This item is currently unavailable. Check back soon.
                </p>
              </div>
            </div>
            <div className="p-4 bg-gray-50 flex justify-between items-center">
              <button
                onClick={() => setWarningMessage(false)}
                className="px-4 py-2 bg-gray-600 text-white rounded-lg hover:bg-gray-700 transition-colors text-sm font-medium"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <section className="text-gray-600 body-font overflow-hidden">
      <div className="container px-5 py-4 mx-auto">
        <div className="lg:w-4/5 mx-auto flex flex-wrap">
          {/* Main Image Section */}
          <div className="lg:w-1/2 w-full mb-6 lg:mb-0">
            <Image
              alt="ecommerce"
              className="w-full sm:w-3/4 md:w-2/3 lg:w-full h-auto object-cover object-center rounded"
              src={mainImage || defaultImageUrl}
              style={{ maxHeight: "500px", objectFit: "contain" }}
              width={500}
              height={500}
              priority
            />
            {/* Thumbnails */}
            <div className="mt-4 flex overflow-x-auto space-x-2">
              {subImages.length > 0 ? (
                subImages.map((image, index) => (
                  <div
                    key={index}
                    className="flex-shrink-0 cursor-pointer border-2 border-gray-300 rounded-lg overflow-hidden hover:border-blue-500 transition-all duration-300"
                    onClick={() => setMainImage(image)}
                  >
                    <Image
                      src={image}
                      alt={`Product view ${index + 1}`}
                      className="w-24 h-auto object-cover"
                      width={100}
                      height={100}
                      loading="lazy"
                    />
                  </div>
                ))
              ) : (
                // If no subImages, show only the default image as thumbnail
                <div className="flex-shrink-0 border-2 border-gray-300 rounded-lg overflow-hidden">
                  <Image
                    src={defaultImageUrl}
                    alt="Default"
                    className="w-24 h-auto object-cover"
                    width={100}
                    height={100}
                    loading="lazy"
                  />
                </div>
              )}
            </div>
          </div>

          {/* Product Details Section */}
          <div className="lg:w-1/2 w-full lg:pr-10 lg:py-6 mb-6 lg:mb-0">
            <h2 className="text-sm title-font text-gray-500 tracking-widest font-Roboto">
              {product.Cat_Name}
            </h2>
            <h1 className="text-gray-900 pt-2 text-3xl title-font font-medium mb-4 font-sans">
              {product.Item_Name}
              <br />
              <span className="text-gray-500 font-Roboto text-sm">Product Code:</span>
              <span className="ml-auto px-2 text-gray-900 text-sm">{product.Item_ID}</span>
            </h1>


            <div className="flex mb-4 border-gray-300">
              <button
                className={`flex-grow py-2 text-lg px-1 font-Roboto cursor-pointer ${activeTab === "description"
                  ? "text-indigo-500 border-b-2 border-indigo-500"
                  : ""
                  }`}
                onClick={() => setActiveTab("description")}
              >
                Description
              </button>
              <button
                className={`flex-grow py-2 text-lg px-1 font-Roboto cursor-pointer ${activeTab === "sizeChart"
                  ? "text-indigo-500 border-b-2 border-indigo-500"
                  : ""
                  }`}
                onClick={() => setActiveTab("sizeChart")}
              >
                Size Chart
              </button>
            </div>

            {activeTab === "sizeChart" && (
              <div className="">
                <Image
                  src={thumsizechart}
                  alt="Size Chart"
                  className="w-full"
                  style={{ width: "800", marginLeft: "10px", borderRadius: "10px" }}
                  width={600}
                  height={600}
                  loading="lazy"
                />
              </div>
            )}

            {activeTab === "description" && (
              <>
                <p className="leading-relaxed mb-4 font-sans">
                  {product.Remark}
                </p>
                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500 font-Roboto text-sm">Size</span>
                  <span className="ml-auto text-gray-900 flex space-x-2">
                    {/* Hide size options until color is selected */}
                    {color && Array.from(new Map(sizeNamesArray.map(item => [item.size, item])).values()).map((sizeOption) => (
                      <button
                        key={sizeOption.size}
                        className={`w-8 h-8 rounded-full border-2 ${size === sizeOption.size
                          ? "border-blue-600 bg-blue-100 text-blue-600 shadow-lg"
                          : "border-gray-300 bg-white text-gray-500"
                          } flex items-center justify-center hover:border-blue-500 hover:shadow-xl`}
                        style={{ fontSize: "0.7rem" }}
                        onClick={() => handleSizeClick(sizeOption.size)}
                      >
                        {sizeOption.size}
                      </button>
                    ))}
                  </span>
                </div>

                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500 font-Roboto text-sm mar">Color</span>
                  <span className="ml-auto flex space-x-2">
                    {Array.from(new Map(colorNamesArray.map(item => [item.color, item])).values()).map((colorOption) => (
                      <button
                        key={colorOption.code}
                        className={`w-8 h-8 rounded-full border-2 ${color === colorOption.color
                          ? "border-blue-600 bg-blue-100 text-blue-600 shadow-lg"
                          : "border-gray-300"
                          } flex items-center justify-center transition-transform transform hover:scale-110`}
                        style={{ backgroundColor: colorOption.code }}
                        onClick={() => handleColorClick(colorOption.color)}
                        title={colorOption.color}
                      />
                    ))}
                  </span>
                </div>

                <div className="flex border-t border-gray-200 py-2">
                  <span className="text-gray-500 font-Roboto text-sm">Availability</span>
                  <span className="ml-auto text-gray-900">
                    {size && color ? (
                      availableQuantity > 0 ? (
                        <span className="text-gray-900">
                          {availableQuantity} {availableQuantity > 1 ? "items" : "item"} in stock
                        </span>
                      ) : (
                        <span className="text-red-600">Out of stock</span>
                      )
                    ) : (
                      <span className="text-gray-900">Select Size and Color</span>
                    )}
                  </span>
                </div>

                <div className="flex items-center justify-between mt-4">
                  <div className="flex flex-col">
                    {product.Discount && Number(product.Discount) > 0 ? (
                      <>
                        <span className="title-font font-medium text-lg text-gray-500 line-through">
                          {formatPrice(product.Sales_Price)}
                        </span>
                        <span className="title-font font-medium text-lg sm:text-2xl font-Roboto tracking-tight leading-none mb-2 text-red-600">
                          {formatPrice(product.Sales_Price - Number(product.Discount))}
                        </span>
                      </>
                    ) : (
                      <span className="title-font font-medium text-lg sm:text-2xl font-Roboto tracking-tight leading-none mb-2 text-red-600">
                        {formatPrice(product.Sales_Price)}
                      </span>
                    )}
                  </div>
                  <div className="flex space-x-5">
                    <button
                      className="btn btn-outline btn-primary hover:btn-primary text-sm sm:text-base px-4 py-2 sm:px-6 sm:py-3 transition-all duration-300 ease-in-out flex items-center justify-center gap-2 group"
                      onClick={() => addToWishList(product)}
                    >
                      <Heart
                        size={20}
                        className="transform group-hover:scale-110 group-hover:fill-current transition-all duration-300 ease-in-out"
                      />
                    </button>
                    <button
                      className="btn btn-outline btn-primary hover:btn-primary text-sm sm:text-base px-4 py-2 sm:px-6 sm:py-3 transition-all duration-300 ease-in-out flex items-center justify-center gap-2 group"
                      onClick={() => addToCart(product)}
                    >
                      Add To Cart
                    </button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>

        <Reviews productId={productId} />
      </div>
    </section>
  );
};

export default VariantDetails;