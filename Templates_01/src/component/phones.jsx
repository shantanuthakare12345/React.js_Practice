import { Component } from "react";
import Display from "../DisplayComponent/Display";

class Phones extends Component {
  render() {
    let phone_data = [
    {
      name: "iPhone 13",
      price: '999$',
      rating: 4.8,
    },
    {
      name: "Samsung Galaxy S21",
      price: '799$',
      rating: 4.6,
    },
    {
      name: "Mercedes",
      price: '70,000$',
      rating: 4.4,
    }
  ];
  return <Display data = {phone_data} displayname="Phone List" />;
}
}

export default Phones;