import { Component } from "react";
import Display from "../DisplayComponent/Display";

class Laptops extends Component {
  render() {
    let laptop_data = [
    {
      name: "MacBook Pro",
      price: '2,000$',
      rating: 4.8,
    },
    {
      name: "Dell XPS",
      price: '1,500$',
      rating: 4.5,
    },
    {
      name: "HP Spectre",
      price: '1,200$',
      rating: 4.3,
    }
  ];
  return <Display data = {laptop_data} displayname="Laptop List" />;
}
}

export default Laptops;