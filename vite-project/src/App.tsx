import { RouterProvider } from "react-router-dom";
import { router } from "./router"; // hoặc ./router/router nếu đúng

export default function App() {
  return <RouterProvider router={router} />;
}
