import Card from "../common/card/Card";

const Dashboard = () => {
  return (
    <div className="grid grid-cols-4 gap-[8px] p-[10px] md:grid-cols-2 sm:grid-cols-1">
      <Card cardTitle="Number of Users" itemNumber={10} />
      <Card cardTitle="Number of Posts" itemNumber={15} />
      <Card cardTitle="Number of Comments" itemNumber={5} />
      <Card cardTitle="Number of Task" itemNumber={20} />
    </div>
  );
};

export default Dashboard;
