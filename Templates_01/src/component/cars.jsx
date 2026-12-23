import { Component } from "react";
import Display from "../DisplayComponent/Display";

class Cars extends Component {
  render() {
    let car_data = [
    {
      name: "BMW",
      price: '50,000$',
      rating: 4.8,
    },
    {
      name: "Audi",
      price: '60,000$',
      rating: 4.5,
    },
    {
      name: "Mercedes",
      price: '70,000$',
      rating: 4.4,
    }
  ];
  return <Display data = {car_data} displayname="Car List" />;
}
}

export default Cars;