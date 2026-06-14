import "./App.css";
import Image1 from "./Assets/Image.png";
import Image2 from "./Assets/Image01.png";
import Image3 from "./Assets/Image02.png";
import Header from "./components/Header";
import "./components/Header.css";
import Card from "./components/Card";
import PromotedCard from "./components/PromotedCard";

function App() {
  const scrollSlider = (sliderId, offset) => {
    const slider = document.getElementById(sliderId);
    if (slider) {
      slider.scrollLeft += offset;
    }
  };

  return (
    <div>
      <Header />
      <div className="page-wrapper">
        <section className="section-heading-row">
          <h2>Your Selling Properties</h2>
          <button className="section-btn">Book a Market Appraisal</button>
        </section>

        <div className="carousel-row">
          <button
            className="left_slide_btn"
            onClick={() => scrollSlider("slider-2", -220)}
          >
            ＜
          </button>

          <div className="slider-container">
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
          </div>

          <button
            className="right_slide_btn"
            onClick={() => scrollSlider("slider-2", 220)}
          >
            ＞
          </button>
        </div>

        <section className="section-heading-row">
          <h2>Your Lettings Properties</h2>
          <button className="section-btn">Book a Market Appraisal</button>
        </section>

        <div className="carousel-row">
          <button
            className="left_slide_btn"
            onClick={() => scrollSlider("slider-3", -220)}
          >
            ＜
          </button>

          <div className="slider-container">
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
          </div>

          <button
            className="right_slide_btn"
            onClick={() => scrollSlider("slider-3", 220)}
          >
            ＞
          </button>
        </div>
      </div>
    </div>
  );
}

export default App;

