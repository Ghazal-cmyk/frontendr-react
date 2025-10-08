import React from "react";
import { useLocation } from "react-router-dom";

function SchoolDetails() {
  const location = useLocation();
  const { school } = location.state || {}; // البيانات القادمة من البحث

  if (!school) return <p>لم يتم اختيار مدرسة.</p>;

  return (
    <div style={{ padding: "20px" }}>
      <h1>{school.name}</h1>
      <img src={school.img} alt={school.name} style={{ width: "300px", borderRadius: "12px" }} />
      <p>المدينة: {school.city}</p>
      <p>النوع: {school.type}</p>
      <p>الرسوم: {school.fees}</p>
      <p>الجنس: {school.gender}</p>
      <p>وصف المدرسة: {school.description}</p>
    </div>
  );
}

export default SchoolDetails;
