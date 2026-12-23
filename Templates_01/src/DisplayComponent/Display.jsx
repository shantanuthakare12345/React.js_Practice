import { useState } from "react";

let Display = ({ data, displayname }) => {
  let [cart, setCart] = useState([]);
  let addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div
      style={{
        margin: "auto",
        textAlign: "center",
        padding: "65px",
      }}
    >
      <h1
        style={{
          backgroundColor: "#16a34a",
          color: "white",
          padding: "15px",
          borderRadius: "10px",
          marginTop: "30px",
        }}
      >
        {displayname}
      </h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
          justifyContent: "center",
        }}
      >
        {data.map((product, index) => {
          return (
            <div
              key={index}
              style={{
                border: "2px solid black",
                padding: "10px",
                margin: "20px",
                width: "300px",
                height: "300px",
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <h3 style={{ color: "red" }}>
                Product Name: {product.name}
              </h3>

              <p>Product Price: {product.price}</p>

              <p>Product Rating: {product.rating}</p>

              <button
                onClick={() => addToCart(product)}
                style={{
                  backgroundColor: "#2563eb",
                  color: "white",
                  padding: "10px 18px",
                  border: "none",
                  borderRadius: "8px",
                  cursor: "pointer",
                  fontSize: "15px",
                  fontWeight: "bold",
                }}
              >
                Add to Cart
              </button>
            </div>
          );
        })}
      </div>

      <hr />
    </div>
  );
};

export default Display;