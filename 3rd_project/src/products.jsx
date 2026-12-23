import React from "react";

class Products extends React.Component {
  productsData = [
    {
      name: "Mobile",
      price: 31000,
      rating: 5,
    },
    {
      name: "Laptop",
      price: 60000,
      rating: 4,
    },
    {
      name: "Projector",
      price: 100000,
      rating: 1,
    },
    {
      name: "PS6",
      price: 100000,
      rating: 5,
    },
  ];
  render() {
    return (
      <article>
        {this.productsData.map((product) => {
          return (
            <div>
              <h2>Product name: {product.name}</h2>
              <p>Product Price: {product.price}</p>
              <p>Product Rating: {product.rating}</p>
            </div>
          );
        })}
      </article>
    );
  }
}

export default Products;