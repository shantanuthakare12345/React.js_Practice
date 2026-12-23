let Phones = () => {
    let product_data = [
        {
            name: "iPhone",
            price: '999$',
            rating: 4.8,
        },
        {
            name: "Samsung Galaxy",
            price: '899$',
            rating: 4.5,
        },
        {
            name: "Google Pixel",
            price: '799$',
            rating: 4.4,
        },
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
                        <th>Phone Name</th>
                        <th>Phone Price</th>
                        <th>Phone Rating</th>
                    </tr>
                </thead>
                <tbody>
                    {product_data.map((phone, index) => {
                        return (
                            <tr key={index}>
                                <td>{phone.name}</td>
                                <td>{phone.price}</td>
                                <td>{phone.rating} ⭐</td>
                            </tr>
                        );
                    })}
                </tbody>
            </table>
        </article>
    );
};

export default Phones;