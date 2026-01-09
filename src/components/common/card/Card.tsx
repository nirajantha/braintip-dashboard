import { Link } from "react-router-dom";

interface CardProps {
  cardTitle?: string;
  itemNumber?: number;
  url?: string;
  stock?: number;
  imageUrl?: string;
}

const Card = ({ cardTitle, itemNumber, url, stock }: CardProps) => {
  return (
    <Link to={`/${url}`} className="no-underline text-[white]">
      <div className="bg-[#196644] h-[8rem] relative rounded-[8px] shadow-[0_35px_35px_rgba(0,0,0,0.25)] flex items-center justify-center gap-[8px]">
        <span className="rounded-full absolute top-[10px] left-[10px] h-[4rem] w-[4rem] bg-[white] text-[black] flex items-center justify-center ">
          {stock ? (
            <div className="flex  items-center">
              <span className="m-[0px]">stock</span>
              <h1 className="text-[18px]">{stock}</h1>
            </div>
          ) : (
            <h1 className="text-[18px]">{itemNumber}</h1>
          )}
        </span>
        <h1 className="text-[20px]">{cardTitle}</h1>
      </div>
    </Link>
  );
};

export default Card;
