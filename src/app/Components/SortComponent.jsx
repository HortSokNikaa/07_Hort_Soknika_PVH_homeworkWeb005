"use client";

export default function SortComponent({ sortAZ, sortZA }) {

  return (
    <div style={{display:"flex", gap:"10px"}}>

      <button onClick={sortAZ}>
        A-Z
      </button>

      <button onClick={sortZA}>
        Z-A
      </button>

    </div>
  );

}
