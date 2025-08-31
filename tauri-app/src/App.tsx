import { createHashRouter, RouterProvider } from "react-router";
import MainView from "./MainView";
import SubView from "./SubView";

const router = createHashRouter([
  { path: "/", element: <MainView /> },
  { path: "/sub", element: <SubView /> },
]);

export default function App() {
  return <RouterProvider router={router} />;
}