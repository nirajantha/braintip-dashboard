import { useSelector } from "react-redux";

import Card from "../common/card/Card";
import WeeklySalesChart from "../common/chart/WeeklySalesChart";
import TopProductsAndAlerts from "../products/TopProductsAndAlert";

type DashboardItem = {
  cardTitle: string;
  itemNumber: number;
  url: string;
};

const Dashboard = () => {
  const { products, loading, error } = useSelector(
    (state: any) => state.products
  );

  const topSellingProducts = products.filter(
    (product: any) => product.stock < 10
  );
  const topRatedProducts = products.filter(
    (product: any) => product.rating > 4
  );

  const categoryCount: Record<string, number> = {};
  products.forEach((product: any) => {
    const category = product.category;
    categoryCount[category] = (categoryCount[category] || 0) + 1;
  });
  const totalCategories = Object.keys(categoryCount).length;

  const dashboardItems: DashboardItem[] = [
    {
      cardTitle: "Total Products",
      itemNumber: products.length,
      url: "products",
    },
    {
      cardTitle: "Highest Rated Product",
      itemNumber: topRatedProducts.length,
      url: "highest-rated-product",
    },
    {
      cardTitle: "Most Sold Product",
      itemNumber: topSellingProducts.length,
      url: "most-sold-product",
    },
    {
      cardTitle: "Category Count",
      itemNumber: totalCategories,
      url: "category",
    },
  ];

  if (loading) return <p className="text-center mt-10">Loading...</p>;
  if (error) return <p className="text-center mt-10 text-red-500">{error}</p>;

  return (
    <div className="p-[4px]">
      <div className="grid grid-cols-4 gap-[8px]">
        {dashboardItems.map((item) => (
          <Card
            key={item.cardTitle}
            cardTitle={item.cardTitle}
            itemNumber={item.itemNumber}
            url={item.url}
          />
        ))}
      </div>
      <TopProductsAndAlerts products={products} />
      <WeeklySalesChart />
    </div>
  );
};

export default Dashboard;
