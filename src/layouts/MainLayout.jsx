import Announcement from "../components/Announcement";
import Topbar from "../components/Topbar";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import TopBtn from "../components/TopBtn";
import { Outlet } from "react-router";
function MainLayout() {
  return (
    <>
      <Announcement />
      <Topbar />
      <Navbar />
      <main>
        <Outlet />
      </main>
      <Footer />
      <TopBtn />
    </>
  );
}

export default MainLayout;
