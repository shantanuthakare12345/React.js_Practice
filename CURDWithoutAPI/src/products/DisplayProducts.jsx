const DisplayProducts = ({ displayProducts }) => {
  return (
    <>
      {displayProducts.map((product) => {
        return (
          <aside key={product.id}>
            <h1>Product Name: {product.product_name}</h1>
            <p>Product Price: {product.product_price}</p>
            <p>Product Rating: {product.product_rating}</p>
            <button onClick={()=>removeProduct(product.id)}>Remove Product</button>
            <button onClick={()=>setPopup(true);
              
            }>Edit Product</button>
          </aside>
        );
      })}
    </>
  );
};

export default DisplayProducts;