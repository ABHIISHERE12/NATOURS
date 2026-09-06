import React from "react";
import axios from "axios";
const auth = () => {
  const signup = async () => {
    const res = await axios.get("https://localhost:3000/v1/api/tours");
  };

  return <div>auth</div>;
};

export default auth;
