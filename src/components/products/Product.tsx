import { useState, useCallback, useMemo } from "react";
import { useSelector, shallowEqual } from "react-redux";

import ProductCard from "../common/productCard/ProductCard";
import ProductDetailModal from "./ProductDetailsModal";

interface Product {
  id: number;
  title: string;
  price: number;
  images: string[];
  rating: number;
  category: string;
}

const Product = () => {
  const products = useSelector(
    (state: any) => state.products.products,
    shallowEqual
  );

  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [open, setOpen] = useState(false);

  const handleProductClick = useCallback((product: Product) => {
    setSelectedProduct(product);
    setOpen(true);
  }, []);

  const productList = useMemo(
    () =>
      products.map((item: Product) => (
        <ProductCard
          key={item.id}
          product={item}
          onClick={handleProductClick}
        />
      )),
    [products, handleProductClick]
  );

  return (
    <div className="h-[100%]">
      <h2 className="text-[black] text-[16px] mb-2">All Products</h2>
      <div className="rounded-[10px] bg-[#f0f2f5] p-[6px] grid grid-cols-4 gap-[20px] overflow-y-scroll max-h-[900px] md:grid-cols-2 sm:grid-cols-1">
        {productList}
      </div>

      {open && selectedProduct && (
        <ProductDetailModal
          open={open}
          product={selectedProduct}
          onClose={() => setOpen(false)}
        />
      )}
    </div>
  );
};

export default Product;
