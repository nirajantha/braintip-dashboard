import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

const weeklySalesData = [
  { day: "Sunday", sold: 12 },
  { day: "Monday", sold: 19 },
  { day: "Tuesday", sold: 7 },
  { day: "Wednesday", sold: 15 },
  { day: "Thursday", sold: 22 },
  { day: "Friday", sold: 18 },
  { day: "Saturday", sold: 9 },
];

const WeeklySalesChart = () => {
  return (
    <div className="w-full h-[300px] mt-[10px]">
      <h2 className="text-[black] text-[16px]">Sold Products (Last 7 Days)</h2>

      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={weeklySalesData}>
          <CartesianGrid strokeDasharray="3 3" />
          <XAxis dataKey="day" />
          <YAxis />
          <Tooltip />
          <Line
            type="monotone"
            dataKey="sold"
            stroke="#2563eb"
            strokeWidth={2}
            dot={{ r: 4 }}
          />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
};

export default WeeklySalesChart;
