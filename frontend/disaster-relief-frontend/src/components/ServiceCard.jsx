import React from "react";
import { useNavigate } from "react-router-dom";

const IMAGE_MAP = {
  food: "/images/food.jpg",
  shelter: "/images/shelter.jpg",
  medical: "/images/medical.jpg",
};

export default function ServiceCard({ label, serviceType, basePath }) {
  const navigate = useNavigate();
  const imgSrc = IMAGE_MAP[serviceType];

  return (
    <div
      className="service-card"
      onClick={() => navigate(`${basePath}/${serviceType}`)}
    >
      <div className="service-card-image-wrap">
        {imgSrc && <img src={imgSrc} alt={label} />}
        <div className="service-card-gradient" />
      </div>
      <div className="service-card-body">
        <div className="service-label">{label}</div>
        <div className="service-desc">
          {serviceType === "food" &&
            "Distribute meals, water and essential supplies to affected families."}
          {serviceType === "shelter" &&
            "Connect people to safe temporary shelters in their area."}
          {serviceType === "medical" &&
            "Coordinate first-aid and urgent medical attention."}
        </div>
      </div>
    </div>
  );
}
