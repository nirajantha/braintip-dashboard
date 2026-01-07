import { NavLink } from "react-router-dom";
import { IoHome } from "react-icons/io5";

const Sidebar = () => {
  return (
    <div className="h-full w-[8rem] flex flex-col items-center bg-[#1E1E2F]">
      <div>
        <h1 className="text-white text-2xl font-bold">Braintip</h1>
      </div>
      <div className="flex flex-col gap-[20px] ">
        <NavLink
          to="/dashboard"
          className={({ isActive }) =>
            `flex no-underline justify-center w-[8rem] ${
              isActive ? "bg-[red] h-[4rem]  text-[white]" : "text-gray-300"
            }`
          }
        >
          <span className="flex items-center gap-[4px]">
            <IoHome size={24} />
            <p className="">Dashboard</p>
          </span>
        </NavLink>
        {/* <NavLink
          to="/About"
          className={({ isActive }) =>
            `flex justify-center flex-start transition-all w-[8rem] ${
              isActive ? " bg-[red] h-[4rem]  text-[white]" : "text-gray-300"
            }`
          }
        >
          <span className="flex justify-center items-center gap-[4px]">
            <IoHome size={24} />
            <p>About</p>
          </span>
        </NavLink> */}
      </div>
    </div>
  );
};

export default Sidebar;
