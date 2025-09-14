export interface IProduct {
  id: number;
  name: string;
  price: number;
  description: string;
}

export const products: IProduct[] = [
  {
    id: 1,
    name: "iPhone 13 Pro",
    price: 30000,
    description: "Điện thoại cao cấp với chip A15 Bionic và camera tiên tiến.",
  },
  {
    id: 2,
    name: "Samsung Galaxy S21 Ultra",
    price: 25000,
    description: "Smartphone flagship của Samsung với camera 108MP.",
  },
  {
    id: 3,
    name: "MacBook Air M1",
    price: 28000,
    description: "Laptop siêu mỏng nhẹ với chip Apple M1 hiệu năng mạnh mẽ.",
  },
  {
    id: 4,
    name: "iPad Pro 12.9",
    price: 20000,
    description: "Máy tính bảng cao cấp với màn hình Liquid Retina HDR.",
  },
];