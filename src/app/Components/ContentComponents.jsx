"use client"
import React, { useState } from "react";
import ViewComponentDetails from "./ViewComponentDetial";
import ViewComponent from "./ViewComponent";
import SortProductComponent from "./SortProductComponent";
const item = [
  {
    id: 1,
    name: "Wireless Mouse",
    price: "$19.99",
    desc: "Ergonomic wireless mouse with adjustable DPI and silent clicks.",
    img: "https://images.unsplash.com/photo-1527814050087-3793815479db",
    bookmarked: false,
  },
  {
    id: 2,
    name: "Webcam 1080p",
    price: "$39.99",
    desc: "Full HD webcam with auto-focus, built-in mic, and low-light support.",
    img: "https://images.unsplash.com/photo-1587614382346-4ec70e388b28",
    bookmarked: false,
  },
  {
    id: 3,
    name: "USB-C Hub",
    price: "$34.00",
    desc: "7-in-1 USB-C hub: HDMI, SD card, USB 3.0, and PD charging.",
    img: "https://images.unsplash.com/photo-1605773527852-c546a8584ea3",
    bookmarked: false,
  },
  {
    id: 4,
    name: "Mechanical Keyboard",
    price: "$59.50",
    desc: "Compact mechanical keyboard with tactile switches and RGB backlight.",
    img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8",
    bookmarked: true,
  },
];

function ContentComponent({data}) {
  
  return (
    <main className="min-h-screen bg-blend-color p-6 text-white font-sans w-full">
      <div className="flex items-center justify-between mb-8 ">
        <button className="px-4 py-1 bg-white text-black text-xs font-bold rounded-full">
          Back
        </button>
        <div className="flex items-center gap-4 text-gray-400">
          <span className="flex items-center gap-1 tet-sm font-semibold  hover:bg-amber-300">
            Your Bookmark <BookmarkIcon className="w-4 h-4 hover:bg-amber-300" />
          </span>
          <SortIcons />
        </div>
      </div>
      <div className="space-y-3">
        {item.map((product) => (
          <div
            key={product.id}  className="flex items-center justify-between p-3 border border-gray-800/40 rounded-xl transition-all"
          >
            <div className="flex items-center gap-4">
              <img
                src={product.img}
                alt={product.name}
                className="w-16 h-12 object-cover rounded-lg bg-white/10"
              />
              <div className="flex flex-col">
                <div className="flex items-center gap-2">
                  <h3 className="font-bold text-sm">{product.name}</h3>
                  <span className="text-xs text-gray-500">{product.name}</span>
                  <BookmarkIcon
                    className={`w-3.5 h-3.5 ${product.bookmarked }`}
                  />
                </div>
                <p className="text-gray-500 text-xs mt-0.5">{product.desc}</p>
              </div>
            </div>
            {/* <button className="bg-blue-950 px-5 py-1.5 rounded-lg text-xs font-bold​​">View</button> */}
            <ViewComponentDetails item={product} />
          

              
            
          </div>
        ))}
      </div>
    </main>
  );
}

const BookmarkIcon = ({ className }) => (
  <svg
    className= {className}  
    xmlns="http://www.w3.org/2000/svg"
    viewBox="0 0 24 24"
    fill="none"
    stroke="currentColor"
    strokeWidth="2"
    strokeLinecap="round"
    strokeLinejoin="round"
  >
    <path d="M19 21l-7-4-7 4V5a2 2 0 0 1 2-2h10a2 2 0 0 1 2 2v16z" />
  </svg>
);
const SortIcons = () => (
  <div className="flex gap-2 opacity-70">
   <svg xmlns="http://www.w3.org/2000/svg" 
   width="24" height="24" viewBox="0 0 24 24" 
   fill="none" stroke="currentColor"
    strokeWidth="2" strokeLinecap="round" 
    strokeLinejoin="round" 
    className="lucide lucide-arrow-up-az-icon lucide-arrow-up-a-z">
    <path d="m3 8 4-4 4 4"/><path d="M7 4v16"/>
    <path d="M20 8h-5"/><path d="M15 10V6.5a2.5 2.5 0 0 1 5 0V10"/>
    <path d="M15 14h5l-5 6h5"/>
    </svg>
    <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" 
    viewBox="0 0 24 24" fill="none" stroke="currentColor" 
    strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" 
    className="lucide lucide-arrow-down-za-icon lucide-arrow-down-z-a">
      <path d="m3 16 4 4 4-4"/><path d="M7 4v16"/><path d="M15 4h5l-5 6h5"/>
      <path d="M15 20v-3.5a2.5 2.5 0 0 1 5 0V20"/><path d="M20 18h-5"/>
      </svg>
  </div>
);
export default ContentComponent;
