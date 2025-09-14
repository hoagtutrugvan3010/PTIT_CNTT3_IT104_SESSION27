import React, { useState, useEffect } from "react";
import { useSearchParams } from "react-router-dom";
import { products } from "../data/products";

export default function ProductList() {
  const [searchParams, setSearchParams] = useSearchParams();
  const searchQuery = searchParams.get("search") || "";

  const [keyword, setKeyword] = useState(searchQuery);

  useEffect(() => {
    setKeyword(searchQuery);
  }, [searchQuery]);

  const handleSearch = () => {
    if (keyword.trim()) {
      setSearchParams({ search: keyword });
    } else {
      setSearchParams({});
    }
  };

  const filteredProducts = products.filter((p) =>
    p.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div style={{ padding: "20px" }}>
      <h2>Danh sách sản phẩm</h2>
      <div style={{ marginBottom: "20px" }}>
        <input
          type="text"
          value={keyword}
          placeholder="Nhập từ khóa..."
          onChange={(e) => setKeyword(e.target.value)}
        />
        <button onClick={handleSearch}>Search</button>
      </div>

      <ul>
        {filteredProducts.map((p) => (
          <li key={p.id}>
            <strong>{p.name}</strong> - {p.price}₫
            <p>{p.description}</p>
          </li>
        ))}
      </ul>

      {filteredProducts.length === 0 && <p>Không có sản phẩm nào.</p>}
    </div>
  );
}