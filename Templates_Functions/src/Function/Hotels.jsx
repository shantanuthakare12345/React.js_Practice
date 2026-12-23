import React from "react";
import DisplayData from "../counter/DisplayData";
let Hotels = ({ updateCart }) => {
    let hotel_data = [
        {
            name: "Hilton",
            price: 200,
            rating: 4.8,
        },
        {
            name: "Marriott",
            price: 250,
            rating: 4.5,
        },
        {
            name: "Hyatt",
            price: 300,
            rating: 4.4,
        }
    ];
    // return (
    //     <article>
    //         <h1>Hotels List</h1>
    //         <ul>
    //             {hotel_data.map((item, index) => (
    //                 <li key={index}>
    //                     {item.name} - {item.price} - {item.rating} stars
    //                 </li>
    //             ))}
    //         </ul>
    //     </article>
    // );

    return <DisplayData data={hotel_data} displayname="Hotels List" updateCart={updateCart} />;
}

export default Hotels;