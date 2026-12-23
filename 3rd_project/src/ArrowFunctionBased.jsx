let ArrowFunctionBasecd = () => {
    let product_data = [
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
    }
    ];
    return (
        <article>
        <h1>I am a named function based component</h1>
        {product_data.map((product) => (
            <div>
                <h2>Product name: {product.name}</h2>
                <p>Product Price: {product.price}</p>
                <p>Product Rating: {product.rating}</p>
            </div>
        ))}
        </article>
    );
};

export default ArrowFunctionBasecd;