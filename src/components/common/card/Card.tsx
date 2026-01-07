interface CardProps {
  cardTitle?: string;
  itemNumber?: number;
}

const Card = ({ cardTitle, itemNumber }: CardProps) => {
  return (
    <div className="bg-[brown] h-[10rem] relative rounded-[8px] shadow-[0_35px_35px_rgba(0,0,0,0.25)] flex items-center justify-center gap-[8px]">
      <span className="rounded-full absolute top-[10px] left-[10px] h-[5rem] w-[5rem] bg-[white] text-[black] flex items-center justify-center ">
        <h1>{itemNumber}</h1>
      </span>
      <h1 className="text-[25px] text-white">{cardTitle}</h1>
    </div>
  );
};

export default Card;
