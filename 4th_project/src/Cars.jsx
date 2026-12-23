
import React from "react";

class Cars extends React.Component {
  CarsData = [
    {
      name: "BMW",
      price: 31000,
      rating: 5,
    },
    {
      name: "Audi",
      price: 60000,
      rating: 4,
    },
    {
      name: "Mercedes",
      price: 100000,
      rating: 4,
    },
    {
      name: "Lamborghini",
      price: 100000,
      rating: 5,
    },
  ];

  render() {
    return (
      <article style={{ display: "flex", justifyContent: "center" }}>
        <table
          border="2"
          cellPadding="10"
          cellSpacing="0"
          style={{
            borderCollapse: "collapse",
            width: "60%",
            textAlign: "center",
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "lightyellow" }}>
              <th>Car Name</th>
              <th>Car Price</th>
              <th>Car Rating</th>
            </tr>
          </thead>

          <tbody>
            {this.CarsData.map((car, index) => {
              return (
                <tr key={index}>
                  <td>{car.name}</td>
                  <td>{car.price}</td>
                  <td>{car.rating} ⭐</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </article>
    );
  }
}

export default Cars;
