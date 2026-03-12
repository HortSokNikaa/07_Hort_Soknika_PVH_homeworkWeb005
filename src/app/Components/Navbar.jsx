import React from "react";
function Navbar() {
  return(
      <html>
        <body>
          <nav className="bg-black w-full h-[50px] flex justify-between">
            <img src="cat.jpg" className="w-11 h-11 rounded-full "></img>

            <input
              className=" bg-gray-200 rounded-2xl p-3"
              type="search"
              id="side-search"
              name="q"
              placeholder="Search by item name..."
            />
          </nav>
        </body>
      </html>
  )
  
}
export default Navbar;
