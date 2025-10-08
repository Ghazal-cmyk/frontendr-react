import React, { useState } from "react";
import { Container, Form, Button } from "react-bootstrap";
import { useNavigate } from "react-router-dom"; // ✅ استدعاء useNavigate

function Search() {
  const navigate = useNavigate(); // ✅ تعريف navigate

  const [filters, setFilters] = useState({
    city: "",
    location: "",
    type: "",
    fees: "",
    gender: "",
  });

  const handleChange = (e) =>
    setFilters({ ...filters, [e.target.name]: e.target.value });

  const handleSearch = () => {
    navigate("/results", { state: { filters } }); // ✅ ينتقل لصفحة النتائج مع البيانات
  };

  return (
    <Container className="my-5">
      <h2 className="mb-4 text-center">🔍 ابحث عن مدرسة</h2>
      <Form
        className="d-flex flex-column gap-3 align-items-center"
        style={{ direction: "rtl" }}
      >
        <Form.Select name="city" value={filters.city} onChange={handleChange}>
          <option value="">اختر المدينة</option>
          <option value="رام الله">رام الله والبيرة</option>
          <option value="نابلس">نابلس</option>
          <option value="القدس">القدس</option>
        </Form.Select>

        <Form.Select
          name="location"
          value={filters.location}
          onChange={handleChange}
        >
          <option value="">اختر المنطقة</option>
          <option value="المصيون">المصيون</option>
          <option value="أم الشرايط">أم الشرايط</option>
          <option value="البالوع">البالوع</option>
        </Form.Select>

        <Form.Select name="type" value={filters.type} onChange={handleChange}>
          <option value="">نوع المدرسة</option>
          <option value="خاصة">خاصة</option>
          <option value="حكومية">حكومية</option>
          <option value="وكالة">وكالة</option>
        </Form.Select>

        <Form.Select name="fees" value={filters.fees} onChange={handleChange}>
          <option value="">الرسوم</option>
          <option value="high">1000 وما فوق</option>
          <option value="low">أقل من 1000</option>
          <option value="free">مجانية</option>
        </Form.Select>

        <Form.Select
          name="gender"
          value={filters.gender}
          onChange={handleChange}
        >
          <option value="">الجنس</option>
          <option value="بنين">بنين</option>
          <option value="بنات">بنات</option>
          <option value="مختلط">مختلط</option>
        </Form.Select>

        <Button variant="success" onClick={handleSearch}>
          ابحث الآن
        </Button>
      </Form>
    </Container>
  );
}

export default Search;
