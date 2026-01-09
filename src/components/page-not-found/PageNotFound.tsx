import { Button } from "antd";

const PageNotFound = () => {
  return (
    <div className="h-[100vh] w-[100vw] bg-[#ffffff] flex flex-col justify-center items-center">
      <h2 className="text-[24px] text-[black]">Page Not Found</h2>
      <Button
        variant="solid"
        type="primary"
        className=" w-[10rem] h-[3rem] text-[white] text-[18px] p-[10px]"
        onClick={() => window.location.replace("/dashboard")}
      >
        Go to Dashboard
      </Button>
    </div>
  );
};

export default PageNotFound;
