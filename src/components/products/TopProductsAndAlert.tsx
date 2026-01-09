import React from "react";

import LowStockAlerts from "../low-stock/LowStockAlert";
import TopProductsTable from "./TopProducts";

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  discountPercentage: number;
  thumbnail: string;
}

interface Props {
  products: Product[];
}

const TopProductsAndAlerts: React.FC<Props> = ({ products }) => {
  const topProducts = [...products]
    .sort((a, b) => b.rating - a.rating)
    .slice(0, 5);
  const lowStockProducts = products.filter((p) => p.stock < 50);

  return (
    <div className="flex items-center gap-[16px] flex-wrap  mt-[10px] rounded-[8px] ">
      <div style={{ flex: 2, minWidth: 400 }}>
        <TopProductsTable products={topProducts} />
      </div>
      <div style={{ flex: 1, minWidth: 250 }}>
        <LowStockAlerts products={lowStockProducts} />
      </div>
    </div>
  );
};

export default TopProductsAndAlerts;
