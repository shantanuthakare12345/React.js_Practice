import React, { useEffect } from 'react'
import { BiColor } from 'react-icons/bi';

const Products = () => {
    let [count, setCount] = React.useState(0);
    let [count2, setCount2] = React.useState(0);
    let [userName, setUserName] = React.useState('');
    let [products, setProducts] = React.useState(null);
    let productsData = async () => {
        let response = await fetch('https://fakestoreapi.com/products');
        let data = await response.json();
        setProducts(data);
    };
    console.log(products);
    useEffect(() => {
      setUserName('Rohit');
    }, [count2]);
  return (
    <div>
      <hr />
      <h1>Count: {count}</h1>
      <button onClick={() => setCount(count + 1)}>Add</button>

      <h1>Counter 2 To Recall the Api</h1>
      <h1>Count2: {count2}</h1>
      <button onClick={() => setCount2(count2 + 1)}>Add</button>

      <h1>Good Morning {userName}</h1>

      {products === null && <h1>Loading....</h1>}

      {products?.map((product) => {
        return (
          <article>
            <img src={product.image} alt="" height={"200px"} width={"200px"} />
            <p>Title: {product.title}</p>
            <p>Price: {product.price}</p>
            <p>Description: {product.description}</p>
          </article>
        );
      })}
    </div>
  )
}

export default Products