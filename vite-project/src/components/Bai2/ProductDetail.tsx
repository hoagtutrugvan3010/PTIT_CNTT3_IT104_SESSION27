import React from "react";
import { useParams } from "react-router-dom";
import { products } from "./ProductList";

export default function ProductDetail() {
  const { id } = useParams<{ id: string }>();
  const product = products.find((p) => p.id === Number(id));

  if (!product) {
    return <h2>Sản phẩm không tồn tại.</h2>;
  }

  return (
    <div>
      <h2>Chi tiết sản phẩm</h2>
      <h3>{product.name}</h3>
      <p>Giá: {product.price.toLocaleString()} đ</p>
      <p>{product.description}</p>
      <img
        src={`https://picsum.photos/300?random=${product.id}`}
        alt={product.name}
        style={{ borderRadius: "8px", marginTop: "10px" }}
      />
    </div>
  );
}