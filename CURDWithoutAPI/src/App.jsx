import { useState } from "react";
import AddProducts from "./products/AddProducts";
import DisplayProducts from "./products/DisplayProducts";

const App = () => {
    let [displayProduct, setDisplayProduct] = useState([]);

    let updateProduct = (data) => {
        let filterProduct = displayProduct.filter((product = product.id == data.id));
        setDisplayProduct([displayProduct[index]])
    }
    let removeProduct = (id) => {
        let filterproduct = displayProduct.filter((product) => product.id !== id);
        setDisplayProduct(filterproduct);
    }
    let editProduct = (id, updatedData) => {
        let updatedProducts = displayProduct.map((product) =>
            product.id === id ? { ...product, ...updatedData } : product
        );
        setDisplayProduct(updatedProducts);
    };
    return (
        <section>
            <article>
                <AddProducts updateProducts={updateProduct} />
            </article>
            <article>
                <DisplayProducts displayProducts={displayProduct} 
                removeProduct={removeProduct} 
                editProduct={editProduct} />
            </article>
        </section>
    );
}

export default App;
