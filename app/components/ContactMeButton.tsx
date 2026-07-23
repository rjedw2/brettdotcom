import React from "react";
import { Link } from "react-router";

const ContactMeButton = () => {
  return (
    <div className="ContactMeDiv">
      <h1 className="ContactButtonTitle">Contact me for more information</h1>
      <Link to="/contact" className="HeaderLink">
        <button className="ContactMeButton">Contact Me</button>
      </Link>
    </div>
  );
};

export default ContactMeButton;
