import React from "react";
import DisplayData from "../counter/DisplayData";

let Food = ({ updateCart }) => {
    let Food_data = [
        {
            name: "Pizza",
            price: 15,
            rating: 4.8,
        },
        {
            name: "Burger",
            price: 10,
            rating: 4.5,
        },
        {
            name: "Pasta",
            price: 12,
            rating: 4.4,
        }
    ];
    // return (
        // <article>
        //     <h1>Food List</h1>
        //     <ul>
        //         {Food_data.map((item, index) => (
        //             <li key={index}>
        //                 {item.name} - {item.price} - {item.rating} stars
        //             </li>
        //         ))}
        //     </ul>
        // </article>
    // );

    return <DisplayData data={Food_data} displayname="Food List" updateCart={updateCart} />;
}

export default Food ;