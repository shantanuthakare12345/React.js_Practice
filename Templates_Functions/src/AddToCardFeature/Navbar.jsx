const Navbar = ({ cart }) => {
  let totalPrice = cart.reduce((total, value) => (total += value.price), 0);
  return (
    <>
      <h1>
        Cart <sup>{cart.length}</sup>
      </h1>
      <h1>Total Price: {totalPrice}$</h1>
    </>
  );
};

export default Navbar;