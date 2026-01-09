import React from "react";
import { Avatar, Image } from "antd";

interface Product {
  id: number;
  title: string;
  stock: number;
}

interface Props {
  products: Product[];
}

const LowStockAlerts: React.FC<Props> = ({ products }) => {
  return (
    <div>
      <h2 className="text-[black] text-[16px]">Low Stock Alerts</h2>
      <div className="rounded-[10px] bg-[#f0f2f5] p-[6px] text-[black] overflow-y-scroll max-h-[400px]">
        {products.map((item) => (
          <div
            className="p-[4px] border-b border-[#8080807d] flex justify-between items-center"
            key={item.id}
          >
            <span className="flex gap-[6px]">
              <Avatar
                size={54}
                icon={
                  <Image
                    src={item.thumbnail}
                    alt={item.title}
                    width={50}
                    height={50}
                  />
                }
              />
              {item.title}
            </span>

            <span> Stock: {item.stock}</span>
          </div>
        ))}
      </div>
    </div>
  );
};

export default LowStockAlerts;
