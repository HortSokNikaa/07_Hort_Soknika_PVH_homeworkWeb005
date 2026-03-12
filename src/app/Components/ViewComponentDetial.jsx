"use client";
import React, { useState } from "react";
import ViewComponent from "./ViewComponent";
export default function ViewComponentDetails({ item }) {
  const [open, setOpen] = useState(false);

  return (
    <div>
      <ViewComponent onClick={() => setOpen(!open)}>View</ViewComponent>
      {open && (
        <dialog
          open
          className="w-full h-full flex justify-center items-center absolute inset-0
             bg-cyan-100/30 rounded-b-md p-5"
        >
          <div className="w-125 h-50 bg-white rounded-2xl p-5">
            <button
              onClick={() => setOpen(!open)}
              className="float-end px-4 py-2
              text-white bg-blue-200 rounded-b-md"
            ></button>
            <div>Id: {item.id}</div>
            <div>Name: {item.name}</div>
            <div>Description: {item.desc}</div>
            <div>Price: {item.price}</div>
          </div>
        </dialog>
      )}
    </div>
  );
}
