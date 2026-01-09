import { Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar/Sidebar";
import Navbar from "../components/navbar/Navbar";
import { fetchProducts } from "../redux/actions/productActions";
import { useEffect } from "react";
import { useDispatch } from "react-redux";

export default function AppLayout() {
  const dispatch = useDispatch<any>();

  useEffect(() => {
    dispatch(fetchProducts());
  }, [dispatch]);

  return (
    <div className="flex h-[100vh] bg-[#ffffff] rounded-[8px] p-[10px] gap-[8px] ">
      <div className="flex-shrink-0">
        <Sidebar />
      </div>
      <div className="flex flex-col flex-1 rounded-[8px] overflow-hidden">
        <Navbar />
        <div className="h-[calc(100%-4rem-20px)] p-[8px] bg-[#F7F7F7] rounded-[10px] mt-[10px]">
          <Outlet />
        </div>
      </div>
    </div>
  );
}
