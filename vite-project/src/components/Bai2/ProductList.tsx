import React from "react";
import { Link } from "react-router-dom";

type Product = {
  id: number;
  name: string;
  price: number;
  description: string;
};

const products: Product[] = [
  { id: 1, name: "Laptop Dell XPS 13", price: 25000000, description: "Laptop mỏng nhẹ, hiệu năng cao." },
  { id: 2, name: "iPhone 14 Pro", price: 30000000, description: "Điện thoại cao cấp của Apple." },
  { id: 3, name: "Samsung Galaxy S23", price: 27000000, description: "Flagship Android mạnh mẽ." },
  { id: 4, name: "Tai nghe Sony WH-1000XM5", price: 8000000, description: "Tai nghe chống ồn hàng đầu." },
  { id: 5, name: "Apple Watch Series 8", price: 12000000, description: "Đồng hồ thông minh hiện đại." },
];

export default function ProductList() {
  return (
    <div>
      <h2>Danh sách sản phẩm</h2>
      <div style={{ display: "flex", gap: "20px", flexWrap: "wrap" }}>
        {products.map((product) => (
          <div
            key={product.id}
            style={{ border: "1px solid #ccc", padding: "10px", borderRadius: "8px", width: "200px" }}
          >
            <h3>{product.name}</h3>
            <p>Giá: {product.price.toLocaleString()} đ</p>
            <p>{product.description}</p>
            <Link to={`/products/${product.id}`}>Xem chi tiết</Link>
          </div>
        ))}
      </div>
    </div>
  );
}

export { products };