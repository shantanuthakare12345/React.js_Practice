function FunctionBased() {
    let productsData = [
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
  return (
    <div>
    <article>
      <h1>Arrow Function Based Component</h1>
      {productsData.map((product) => (
        <div>
          <h2>Product name: {product.name}</h2>
            <p>Product Price: {product.price}</p>
            <p>Product Rating: {product.rating}</p>
        </div>
      ))}
      <p>This is a simple arrow function based component.</p>
    </article>
    </div>
  );
}
export default FunctionBased;
