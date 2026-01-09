import React from "react";
import { FaStar } from "react-icons/fa";

interface ProductCardProps {
  product: {
    images: string[];
    title: string;
    rating: number;
    category: string;
    price: number;
  };
  onClick: (product: ProductCardProps["product"]) => void;
}
const ProductCard = React.memo(({ product, onClick }: ProductCardProps) => {
  const { images, title, rating, category, price } = product || {};
  const imageSrc = images?.[0] || "/placeholder.png"; // fallback image

  return (
    <div
      onClick={() => onClick(product)}
      className="bg-[#000000bb] rounded-[10px] h-[350px] cursor-pointer hover:scale-[1.02] transition"
    >
      <div className="h-[50%] bg-[white] rounded-t-[10px] ">
        <img
          height={200}
          width={200}
          src={imageSrc}
          alt={title}
          className="h-full w-full object-contain rounded-t-[10px]"
        />
      </div>
      <div className=" text-[white] flex flex-col ml-[6px]  rounded-b-[10px]">
        <h2 className="text-[22px] font-[bold]  m-[0px]">{title}</h2>
        <p className="text-[20px] font-[bold] m-[0px]">{category}</p>
        <p className="text-[20px] font-[bold] m-[0px]">${price}</p>
        <div className="flex items-center gap-1">
          <FaStar size={20} className="text-[yellow]" />
          <span className="ml-2 text-sm text-gray-300">
            ({rating.toFixed(1)})
          </span>
        </div>
      </div>
    </div>
  );
});

export default ProductCard;
