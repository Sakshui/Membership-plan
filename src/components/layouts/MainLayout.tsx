import React from "react";
import { Outlet } from "react-router-dom";
import Header from "./Header";

interface MainLayoutProps {
  children?: React.ReactElement | React.ReactElement[]; // 👈 typed as element(s)
}

const MainLayout: React.FC<MainLayoutProps> = ({children}) => {
  return (
    <div className="flex h-screen overflow-hidden bg-gray-50 text-black w-full">
      <div className="flex flex-col flex-1 overflow-hidden">
        {/* <Header children={children} /> */}
        <main className="flex-1 overflow-y-auto bg-gray-50">
          {/* <div className="px-6 mx-auto py-4 "> */}
            <Outlet />
          {/* </div> */}
        </main>
      </div>
    </div>
  );
};

export default MainLayout;
