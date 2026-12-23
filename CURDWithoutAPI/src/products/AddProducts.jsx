import { useState } from "react";
import Input from "../components/Input";

const AddProducts = ({ updateProducts }) => {
  let [productDetails, setProductDetails] = useState({
    id: crypto.randomUUID(),
    product_name: "",
    product_price: "",
    product_rating: "",
  });
  let { product_name, product_rating, product_price } = productDetails;
  let formData = [
    {
      label: "product_name",
      placeholder: "Enter The Product Name",
      type: "text",
      value: product_name,
    },
    {
      label: "product_price",
      placeholder: "Enter The Product Price",
      type: "number",
      value: product_price,
    },
    {
      label: "product_rating",
      placeholder: "Enter The Product Rating",
      type: "number",
      value: product_rating,
    },
  ];
  let handleChange = (e) => {
    let { name, value } = e.target;
    setProductDetails({ ...productDetails, [name]: value });
  };

  let handleSubmit = (e) => {
    e.preventDefault();
    console.log(productDetails);
    updateProducts(productDetails);
    setProductDetails({
      id: crypto.randomUUID(),
      product_name: "",
      product_price: "",
      product_rating: "",
    });
  };
  return (
    <form onSubmit={handleSubmit}>
      {formData.map((data) => {
        return (
          <Input
            key={data.label}
            handleChange={handleChange}
            type={data.type}
            label={data.label}
            placeholder={data.placeholder}
            value={data.value}
          />
        );
      })}
      <button>Add product</button>
    </form>
  );
};

export default AddProducts;