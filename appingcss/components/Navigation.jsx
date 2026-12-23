import DataList from "./DataList";


const Navigation = () => {
  let navigationData = ["Home", "About Us", "Contact Us", "Services"];
  return (
    <>
      <DataList data={navigationData} />
    </>
  );
};

export default Navigation;