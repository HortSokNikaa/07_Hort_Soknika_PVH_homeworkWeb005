
import ContentComponent from "./Components/ContentComponents";
import Sidebar from "./Components/Sidebar";
import Navbar from "./Components/Navbar";
import ViewComponentDetail from "./Components/ViewComponentDetial";
import ViewComponent from "./Components/ViewComponent";

import { items } from "./items";



export default function Home() {
  return (
    <div className="flex flex-col">
      <Navbar />
      <div className="flex bg-black">
        <Sidebar />
        <ContentComponent />
        <ViewComponentDetail />
        <ViewComponent />
       
       
     
      </div>
    </div>
  );
}
