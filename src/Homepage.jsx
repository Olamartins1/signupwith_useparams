import React from "react";
import "./Page.css";
import { useNavigate } from "react-router-dom";
import { useParams } from "react-router-dom";

const Homepage = () => {
  const navigate = useNavigate();
  const { name, email, address, phone } = useParams();
  const handleClickloginPage = () => {
    navigate("/signup");
  };
  return (
    <>
      <div class="Home">
        <h2>WELCOME TO THE HOMEPAGE</h2>
        <div className="userdetails" style={{ padding: "20px" }}>
          <h1>User Details</h1>
          <p>
            <strong>Name:</strong> {name}
          </p>
          <p>
            <strong>Email:</strong> {email}
          </p>
          <p>
            <strong>Address:</strong> {address}
          </p>
          <p>
            <strong>Phone:</strong> {phone}
          </p>
        </div>
        <button className="forhome" onClick={handleClickloginPage}>
          LogIn Page
        </button>
      </div>
    </>
  );
};

export default Homepage;
