import React from "react";
let DisplayData = ({ data, displayname, updateCart }) => {
  return (
    <section style={{ itemsAlign: "center", textAlign: "center" }}>
      <h1 style={{ fontFamily: "italic", fontSize: "24px", fontWeight: "bold" }}>{displayname}</h1>

      {data.map((item, index) => {
        return (
          <div key={index} style={{ display: "inline-block",
           width: "300px", margin: "20px", 
           border: "2px solid black", flexDirection: "column",
            alignItems: "center", textAlign: "center",
            padding: "10px", borderRadius: "5px", 
            backgroundColor: "#50b2f8", boxShadow: "0 8px 12px rgba(0, 0, 0, 1)" }}>
            <article>
              <h2>Name: {item.name}</h2>

              <p>Price: {item.price}$</p>

              <p>Rating: {item.rating}★</p>

              <button onClick={() => updateCart(item)} style={{ padding: "10px",
                 backgroundColor: "yellow", color: "Red", border: "none", borderRadius: "5px", cursor: "pointer" }}>
                Add To Cart
              </button>
            </article>

          </div>
        );
      })}
    </section>
  );
};

export default DisplayData;
