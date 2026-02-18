import React from "react";
import Carousel from "react-bootstrap/Carousel";

function UncontrolledExample() {
  return (
    <div className="mt-4">
      <Carousel className="w-100">
        
        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://i.ytimg.com/vi/NJ1xPGMu6vY/maxresdefault.jpg"
            alt="First slide"
            style={{ height: "60vh", objectFit: "cover" }}
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://cdn.aptoide.com/imgs/7/1/4/7143bbeba5709ae406ba81e971452c38_fgraphic.png"
            alt="Second slide"
            style={{ height: "60vh", objectFit: "cover" }}
          />
        </Carousel.Item>

        <Carousel.Item>
          <img
            className="d-block w-100"
            src="https://dutchuncles.in/wp-content/uploads/2021/05/PhonePe-Copy.jpg"
            alt="Third slide"
            style={{ height: "60vh", objectFit: "cover" }}
          />
        </Carousel.Item>

      </Carousel>
    </div>
  );
}

export default UncontrolledExample;
