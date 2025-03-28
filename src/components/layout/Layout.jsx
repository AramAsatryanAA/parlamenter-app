import { Outlet } from "react-router-dom";

import Footer from "./Footer";

import appBgImage from "@/assets/app-bg.png";

export default function Layout() {
  return (
    <div className="app-wrapper">
      <img src={appBgImage} alt="app bg" className="absolute inset-0" />
      <div className="app-container">
        <Outlet />

        <Footer />
      </div>
    </div>
  );
}
