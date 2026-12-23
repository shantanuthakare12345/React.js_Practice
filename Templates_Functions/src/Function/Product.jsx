import React from "react";
import DisplayData from "../counter/DisplayData";
let Product = ({ updateCart }) => {
    let product_data = [
        {
            name: "iPhone",
            price: 999,
            rating: 4.8,
        },
        {
            name: "Samsung Galaxy",
            price: 899,
            rating: 4.5,
        },
        {
            name: "Google Pixel",
            price: 799,
            rating: 4.4,
        }
    ];
    // return (
    //     <article>
    //         <h1>Product List</h1>
    //         <ul>
    //             {product_data.map((item, index) => (
    //                 <li key={index}>
    //                     {item.name} - {item.price} - {item.rating} stars
    //                 </li>
    //             ))}
    //         </ul>
    //     </article>
    // );

    return <DisplayData data={product_data} displayname="Product List" updateCart={updateCart} />;
}

export default Product;