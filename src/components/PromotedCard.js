import React from 'react'
import "./Card.css";
import Location from "../Assets/location.png";
import Bed from "../Assets/bed.png";
import Bath from "../Assets/bathtub.png";
import Space from "../Assets/crop.png";
import Share from "../Assets/share.png";

const PromotedCard = ({data}) => {
    return (
        <div className="card" style={{height:""}}>
          <div className="card-container">
            <div style={{ position: "relative", display: "inline-block" }}>
              <img className="img-container" src={data} alt =""/>
              <img
                style={{
                  position: "absolute",
                  right: "3px",
                  top: "10px",
                  width: "40px",
                  height: "40px",
                  opacity: "1",
                  cursor: "pointer",
                }}
                src={Share} alt =""
              />
              <div
                style={{
                  position: "absolute",
                  left: "5px",
                  width: "90px",
                  bottom: "-10px",
                  height: "20px",
                  backgroundColor: "white",
                  color: "orange",
                  textAlign: "center",
                  padding: "5px",
                  borderRadius: "5px"
                }}
              >
                Apartment
              </div>
            </div>
            <div
                style={{
                  margin: "25px", 
                  width: "90px",
                  backgroundColor: "green",
                  color: "white",
                  textAlign: "center",
                  padding: "4px",
                  fontSize: "15px",
                  borderRadius: "50px"
                }}
              >
                Occupied
              </div>
            <div className="container">
              <div className="description">
                <h4 className="title-text">The Ritz-Carlton Residences</h4>
                <div className="loc-container">
                  <img className="loc-image" src={Location} alt =""/>
                  <h4 className="address">
                    71 Cherry Court Southampton, So53 5pd Uk
                  </h4>
                </div>
              </div>
              <div className="icons">
                <img src={Bed} alt =""/>
                <p>3</p>
                <img src={Bath} alt =""/>
                <p>2</p>
                <img src={Space} alt =""/>
                <p>3333 Sqft</p>
              </div>
              <p className="price">£6,500,000</p>
            </div>
          </div>
        </div>
      );
}

export default PromotedCard
