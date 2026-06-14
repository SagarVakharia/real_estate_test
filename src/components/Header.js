import React from "react";
import logo from "../Assets/logo.png";
import User from "../Assets/User.png";
import Notification from "../Assets/Notification.png";

const Header = () => {
  return (
    <div className="Header">
      <div className="FirstHeader">
          <img className="HeaderLogo" src={logo} alt="" />
        <div className="NavItems">
          {/* 1st Dropdown */}
          <select>
            {/* Default placeholder option */}
            <option value="">Home</option>
            {/* Other options */}
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
          </select>

          {/* 2nd Dropdown */}
          <select>
            <option value="">Lettings</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
          </select>

          {/* 3rd Dropdown */}
          <select>
            <option value="">Selling</option>
            <option value="option1">Option 1</option>
            <option value="option2">Option 2</option>
          </select>
        </div>
        
        <div className="GeneralContainer">
          <img className="NotificationLogo" src={Notification} alt="" />
          <img className="LoginLogo" src={User} alt="" />
        </div>
      </div>

        {/* Sub Header  */}
      <div className="HeaderContent">
        <div className="SecondHeader">
          <button className="HomeButton">Home</button>
          <button className="OverviewButton1">Overview</button>
        </div>
        <h3 className="Heading">Welcome to Druce</h3>
        <div className="SecondHeader">
          <button className="OverviewButton2">Overview</button>
          <button className="ContactsButton">Contacts</button>
        </div>
      </div>
    </div>
  );
};

export default Header;
