function Fruits() {
  const fruits = [
    { name: "Apple", price: '1.5$', rating: 4.5 },
    { name: "Banana", price: '0.5$', rating: 4.0 },
    { name: "Orange", price: '1.0$', rating: 4.2 },
    { name: "Mango", price: '2.0$', rating: 4.8 },
    { name: "Grapes", price: '1.8$', rating: 4.3 },
  ];
  return (
      <article style={{ display: "flex", justifyContent: "center" }}>
        <table
          border="2"
          cellPadding="10"
          cellSpacing="0"
          style={{
            borderCollapse: "collapse",
            width: "60%",
            textAlign: "center"
          }}
        >
          <thead>
            <tr style={{ backgroundColor: "lightyellow" }}>
              <th>Fruit Name</th>
              <th>Fruit Price</th>
              <th>Fruit Rating</th>
            </tr>
          </thead>

          <tbody>
            {fruits.map((fruit, index) => {
              return (
                <tr key={index}>
                  <td>{fruit.name}</td>
                  <td>{fruit.price}</td>
                  <td>{fruit.rating} ⭐</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </article>
    );
}

export default Fruits;
