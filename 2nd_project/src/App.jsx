import React from "react";

const productDetails = [
  {
    productName: "Mobile",
    productPrice: 10000,
    productColor: "Black",
  },
  {
    productName: "Laptop",
    productPrice: 50000,
    productColor: "Silver",
  },
  {
    productName: "Tablet",
    productPrice: 20000,
    productColor: "White",
  },
  {
    productName: "Headphones",
    productPrice: 2000,
    productColor: "Black",
  },
  {
    productName: "Smartwatch",
    productPrice: 5000,
    productColor: "Black",
  },
  {
    productName: "Camera",
    productPrice: 15000,
    productColor: "Black",
  },
];

export default function App() {
  const [cart, setCart] = React.useState([]);

  const addToCart = (product) => {
    setCart([...cart, product]);
  };

  return (
    <div
      style={{
        alignItems: "center",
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
          textAlign: "center",
          marginTop: "30px",
        }}
      >
        Product Details
      </h1>

      <div
        style={{
          display: "flex",
          gap: "10px",
          flexWrap: "wrap",
        }}
      >
        {productDetails.map((product, index) => {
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
              <h3 style={{ color: "red" }}>Product Name: {product.productName}</h3>

              <p>Product Price: ₹{product.productPrice}</p>

              <p>Product Color: {product.productColor}</p>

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

      {cart.map((item, index) => {
        return (
          <div key={index}>
            <p>Product: {item.productName}</p>
            <p>Price: ₹{item.productPrice}</p>
            <p>Color: {item.productColor}</p>
            <hr />
          </div>
        );
      })}
    </div>
  );
}
