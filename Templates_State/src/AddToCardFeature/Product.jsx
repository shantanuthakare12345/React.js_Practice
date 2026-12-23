const Products = ({ updateCart }) => {
  let productsData = [
    {
      name: "Mobile",
      price: 30000,
      rating: 5,
    },
    {
      name: "Shirt",
      price: 2000,
      rating: 4.9,
    },
    {
      name: "Jeans",
      price: 2000,
      rating: 4.9,
    },
  ];

  return (
    <section>
      {productsData.map((product) => {
        return (
          <>
            <article>
              <h1>Product Name: {product.name}</h1>
              <p>Product Price: {product.price}</p>
              <p>Product Rating: {product.rating}</p>
              <button
                onClick={() => {
                  updateCart(product);
                }}
              >
                Add To Cart
              </button>
            </article>
            <hr />
          </>
        );
      })}
    </section>
  );
};

export default Products;