import React from "react";
function Sidebar() {
  return (
    <aside className="bg-black w-[200px] space-y-2 px-3">
      <h1 className="text-white">Menu</h1>
      <div className="w-full h-11 bg-gray-400 rounded-md pl-2 text-white flex items-center">
        Overview
      </div>
      <div className="w-full h-11 bg-gray-400 rounded-md pl-2 text-white flex items-center">
        Items
      </div>
      <div className="w-full h-11 bg-gray-400 rounded-md pl-2 text-white flex items-center">
        Orders
      </div>
      <div className="w-full h-11 bg-gray-400 rounded-md pl-2 text-white flex items-center">
        Customers
      </div>
      <div className="w-full h-11 bg-gray-400 rounded-md pl-2 text-white flex items-center">
        Settings
      </div>
    </aside>
  );
}
export default Sidebar;
