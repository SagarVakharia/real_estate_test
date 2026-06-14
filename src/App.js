import "./App.css";
import Image1 from "./Assets/Image.png";
import Image2 from "./Assets/Image01.png";
import Image3 from "./Assets/Image02.png";
import Header from "./components/Header";
import "./components/Header.css";
import Card from "./components/Card";
import PromotedCard from "./components/PromotedCard";

function App() {
  return (
    <div className="">
      <Header />
      <div style={{ background: "rgb(250, 249, 246)" }}>
        <div style={{ display: "flex", background: "rgb(250, 249, 246)" }}>
          <h2 style={{ marginLeft: "234px", fontWeight:"500" }}>Your Selling Properties</h2>
          <button
            style={{
              backgroundColor: "#0C1A4B",
              color: "white",
              height: "50px",
              marginLeft: "560px",
              marginTop: "10px",
              borderRadius: "4px",
              borderStyle: "none",
              cursor: "pointer",
            }}
          >
            Book a Market Appraisal
          </button>
        </div>


        {/* First Carousel Starts */}
        <div className="App">
          {/* Left Button 1  */}
          <button
            className="left_slide_btn"
            onClick={(e) => {
              const slider = document.getElementById("slider-2");
              console.log(e);
              if (
                e.target.matches(".left_slide_btn") ||
                e.target.closest(".left_slide_btn")
              ) {
                slider.scrollLeft -= 220;
              }
            }}
          >
            ＜
          </button>
          <div className="all-cards" id="slider-2">
            <Card data={Image1} alt="" />
            <Card data={Image2} alt="" />
            <Card data={Image3} alt="" />
            <Card data={Image1} alt="" />
            <Card data={Image2} alt="" />
            <Card data={Image3} alt="" />
            <Card data={Image1} alt="" />
            <Card data={Image3} alt="" />
            <Card data={Image2} alt="" />
            <Card data={Image1} alt="" />
          </div>
          {/* Right Button 1  */}
          <button
            className="right_slide_btn"
            onClick={(e) => {
              const slider = document.getElementById("slider-2");
              if (
                e.target.matches(".right_slide_btn") ||
                e.target.closest(".right_slide_btn")
              ) {
                slider.scrollLeft += 220;
              }
            }}
          >
            ＞
          </button>
        </div>
        <br />
        <div style={{ display: "flex" }}>
          <h2 style={{ marginLeft: "234px", fontWeight:"500"}}>Your Lettings Properties</h2>
          <button
            style={{
              backgroundColor: "#0C1A4B",
              color: "white",
              height: "50px",
              marginLeft: "547px",
              marginTop: "10px",
              borderRadius: "4px",
              borderStyle: "none",
              cursor: "pointer",
            }}
          >
            Book a Market Appraisal
          </button>
        </div>
        


        {/* Second Carousel Starts */}
        <div className="App">
          {/* Left Button 2  */}
          <button
            className="left_slide_btn"
            onClick={(e) => {
              const slider = document.getElementById("slider-3");
              if (
                e.target.matches(".left_slide_btn") ||
                e.target.closest(".left_slide_btn")
              ) {
                slider.scrollLeft -= 220;
              }
            }}
          >
            ＜
          </button>
          <div className="all-cards" id="slider-3">
            <PromotedCard data={Image1} alt="" />
            <PromotedCard data={Image2} alt="" />
            <PromotedCard data={Image3} alt="" />
            <PromotedCard data={Image1} alt="" />
            <PromotedCard data={Image2} alt="" />
            <PromotedCard data={Image3} alt="" />
            <PromotedCard data={Image1} alt="" />
            <PromotedCard data={Image2} alt="" />
            <PromotedCard data={Image3} alt="" />
            <PromotedCard data={Image1} alt="" />
          </div>
          {/* Right Button 2  */}
          <button
            className="right_slide_btn"
            onClick={(e) => {
              const slider = document.getElementById("slider-3");
              if (
                e.target.matches(".right_slide_btn") ||
                e.target.closest(".right_slide_btn")
              ) {
                slider.scrollLeft += 220;
              }
            }}
          >
            ＞
          </button>
        </div>
      </div>
    </div>
  );
}
export default App;
