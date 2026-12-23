import React from 'react'

const UpdateProducts = () => {
    let [productDetails, setProductDetails] = useState({
        id,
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
    <form action="">
        {
            formData.map(value =>{
                return <Input 
                type={value.type} 
                value ={value.value} 
                placeholder={value.placeholder}
        
                })
                
            })
        }
    </form>
  )
}

export default UpdateProducts
