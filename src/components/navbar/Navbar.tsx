import styled from "styled-components";
import { Avatar } from "antd";
import { IoMailOutline, IoNotificationsOutline } from "react-icons/io5";
import { UserOutlined } from "@ant-design/icons";

import Search from "../common/search/Search";

const CircularWrapper = styled.div`
  border-radius: 50%;
  width: 3rem;
  height: 3rem;
  padding: 4px;
  display: flex;
  align-items: center;
  justify-content: center;
  background-color: #ffffff;
`;

const Navbar = () => {
  return (
    <div className="h-[4rem] w-[full] bg-[#F7F7F7] rounded-[8px] flex items-center justify-between p-[8px]">
      <div className="w-[50%] flex justify-between items-center">
        <Search />
      </div>
      <div className="flex justify-end items-center w-[50%] gap-[4rem] ">
        <span className="flex gap-[10px]">
          <CircularWrapper>
            <IoMailOutline size={25} className="text-[black]" />
          </CircularWrapper>
          <CircularWrapper>
            <IoNotificationsOutline size={25} className="text-[black]" />
          </CircularWrapper>
        </span>
        <div className="flex items-center gap-[6px] ">
          <Avatar size={54} icon={<UserOutlined />} />
          <span className="text-[black] flex flex-col">
            <p className="m-[0px]">Nirajan Thapa</p>
            <p className="m-[0px]">nirajan@gmail.com</p>
          </span>
        </div>
      </div>
    </div>
  );
};

export default Navbar;
