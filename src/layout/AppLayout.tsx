// src/components/layout/AppLayout.tsx

import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";
import Navbar from "../components/navbar/Navbar";

export default function AppLayout() {
  return (
    <div className="flex  h-[100vh] w-[100vw]">
      <Sidebar />
      <div className="w-[100%] h-[100%]">
        <Navbar />
        <div className=" h-[calc(100%-5rem-20px)] p-[10px] ">
          <div className=" h-full rounded-[8px] bg-[#F5F5F5]">
            <Outlet />
          </div>
        </div>
      </div>
    </div>
  );
}
