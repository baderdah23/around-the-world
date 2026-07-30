import { Outlet } from "react-router-dom";
import { Header } from "../component";

export const Layout = () => {
  return (
    <div className="min-h-screen min-w-full bg-gray-100 dark:bg-gray-900 dark:text-white">
      <Header />
      <div className="container mx-auto px-5 md:px-0">
        <Outlet />
      </div>
    </div>
  );
};
