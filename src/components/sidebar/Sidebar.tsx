import type { JSX } from "react";
import { NavLink } from "react-router-dom";
import { FiBox } from "react-icons/fi";
import { MdOutlineDashboardCustomize } from "react-icons/md";
import {
  IoHelpCircleOutline,
  IoLogOutOutline,
  IoSettingsOutline,
} from "react-icons/io5";

import logo from "../../assets/images/braintip_logo.jpeg";

type MenuItem = {
  label: string;
  path: string;
  icon: JSX.Element;
};

type MenuCategory = {
  title: string;
  items: MenuItem[];
};

const sidebarMenu: MenuCategory[] = [
  {
    title: "Menu",
    items: [
      {
        label: "Dashboard",
        path: "/dashboard",
        icon: <MdOutlineDashboardCustomize size={25} />,
      },

      {
        label: "Products",
        path: "/products",
        icon: <FiBox size={25} />,
      },
    ],
  },
];
const sidebarGeneralMenu: MenuCategory[] = [
  {
    title: "General",
    items: [
      {
        label: "Settings",
        path: "/settings",
        icon: <IoSettingsOutline size={25} />,
      },

      { label: "Help", path: "/help", icon: <IoHelpCircleOutline size={25} /> },
      { label: "Logout", path: "/logout", icon: <IoLogOutOutline size={25} /> },
    ],
  },
];

const Sidebar = () => {
  return (
    <div className="h-full w-[220px] flex flex-col rounded-[8px] bg-[#F7F7F7] p-4">
      <div className="flex items-center gap-[8px]">
        <img height={50} width={50} src={logo} alt="Braintip Logo" />
        <h1 className="text-[black] text-2xl font-bold">Braintip</h1>
      </div>

      <div className="ml-[10px] mt-[2rem]">
        {sidebarMenu.map((category) => (
          <div key={category.title} className="mb-8">
            <p className="text-[black] font-semibold mb-2">{category.title}</p>
            <div className="flex flex-col gap-[10px]">
              {category.items.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-[8px] no-underline w-[8rem] p-2 rounded ${
                      isActive ? " text-[#196644] font-[bold]" : "text-[black]"
                    }`
                  }
                >
                  {item.icon}
                  <span className="text-[20px]">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="ml-[10px] mt-[10rem]">
        {sidebarGeneralMenu.map((category) => (
          <div key={category.title} className="mb-8">
            <p className="text-[black] font-semibold mb-2">{category.title}</p>
            <div className="flex flex-col gap-[10px]">
              {category.items.map((item) => (
                <NavLink
                  key={item.label}
                  to={item.path}
                  className={({ isActive }) =>
                    `flex items-center gap-[8px] no-underline w-[8rem] p-2 rounded ${
                      isActive ? " text-[#196644] font-[bold]" : "text-[black]"
                    }`
                  }
                >
                  {item.icon}
                  <span className="text-[20px]">{item.label}</span>
                </NavLink>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Sidebar;
