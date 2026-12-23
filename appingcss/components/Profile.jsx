import React from "react";
import DataList from "./DataList";

const Profile = () => {
  let profileData = ["Cart", "Wishlist", "Login", "Sign Up"];
  return (
    <>
      <DataList data={profileData} />
    </>
  );
};

export default Profile;