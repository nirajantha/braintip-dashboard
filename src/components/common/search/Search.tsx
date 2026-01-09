import { Input } from "antd";
import { IoSearchOutline } from "react-icons/io5";

const Search = () => {
  return (
    <div className="w-[30rem] ">
      <Input
        className="rounded-[20px] h-[3rem] text-[black] border-none focus:outline-none placeholder:text-[black] "
        size="large"
        placeholder="Search products..."
        prefix={<IoSearchOutline size={25} />}
      />
    </div>
  );
};

export default Search;
