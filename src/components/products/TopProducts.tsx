import React from "react";
import { Table, Image, Tag } from "antd";

interface Product {
  id: number;
  title: string;
  category: string;
  price: number;
  stock: number;
  rating: number;
  discountPercentage: number;
  thumbnail: string;
}

interface Props {
  products: Product[];
}

const TopProductsTable: React.FC<Props> = ({ products }) => {
  const columns = [
    {
      title: "Thumbnail",
      dataIndex: "thumbnail",
      key: "thumbnail",
      render: (url: string) => <Image width={40} src={url} />,
    },
    {
      title: "Product",
      dataIndex: "title",
      key: "title",
    },
    {
      title: "Category",
      dataIndex: "category",
      key: "category",
      render: (cat: string) => <Tag color="blue">{cat}</Tag>,
    },
    {
      title: "Price",
      dataIndex: "price",
      key: "price",
      render: (price: number) => `$${price.toFixed(2)}`,
    },
    {
      title: "Stock",
      dataIndex: "stock",
      key: "stock",
      render: (stock: number) =>
        stock < 20 ? <Tag color="red">{stock}</Tag> : stock,
    },
    {
      title: "Rating",
      dataIndex: "rating",
      key: "rating",
      render: (rating: number) => `${rating} ⭐`,
    },
    {
      title: "Discount",
      dataIndex: "discountPercentage",
      key: "discount",
      render: (discount: number) => `${discount.toFixed(1)}%`,
    },
  ];

  return (
    <div>
      <h2 className=" text-[black] text-[16px]">Top Products</h2>
      <Table
        columns={columns}
        dataSource={products}
        rowKey="id"
        pagination={false}
      />
    </div>
  );
};

export default TopProductsTable;
