import React from "react";
import { Container, Row, Col, Card, Button } from "react-bootstrap";
import { useLocation, useNavigate } from "react-router-dom";

function Results() {
  const location = useLocation();
  const navigate = useNavigate();
  const { filters } = location.state || {};

  // بيانات المدارس المؤقتة
  const allSchools = [
    { id: 1, name: "مدرسة المستقبل", type: "خاصة", city: "رام الله", img: "https://via.placeholder.com/200x150" },
    { id: 2, name: "مدرسة النجاح", type: "حكومية", city: "نابلس", img: "https://via.placeholder.com/200x150" },
    { id: 3, name: "مدرسة القدس", type: "وكالة", city: "القدس", img: "https://via.placeholder.com/200x150" },
  ];

  // فلترة النتائج
  const results = allSchools.filter(
    (s) =>
      (!filters.city || s.city === filters.city) &&
      (!filters.type || s.type === filters.type)
  );

  const cardBg = (type) => {
    switch (type) {
      case "خاصة":
        return "#e8f5e9";
      case "حكومية":
        return "#e3f2fd";
      case "وكالة":
        return "#fff8e1";
      default:
        return "#fff";
    }
  };

  return (
    <Container className="my-5 text-center" style={{ direction: "rtl" }}>
      <h2 className="mb-4">🏫 نتائج البحث</h2>
      <Button variant="secondary" className="mb-4" onClick={() => navigate(-1)}>
        🔙 رجوع للبحث
      </Button>

      <Row className="g-4">
        {results.length > 0 ? (
          results.map((school) => (
            <Col key={school.id} xs={12} sm={6} md={4} lg={3}>
              <Card
                style={{
                  backgroundColor: cardBg(school.type),
                  border: "none",
                  borderRadius: "10px",
                }}
                className="text-center shadow-sm"
              >
                <Card.Img
                  variant="top"
                  src={school.img}
                  alt={school.name}
                  style={{ height: "150px", objectFit: "cover", borderRadius: "10px 10px 0 0" }}
                />
                <Card.Body>
                  <Card.Title>{school.name}</Card.Title>
                  <Card.Text>
                    النوع: {school.type} <br />
                    المدينة: {school.city}
                  </Card.Text>
                  <Button variant="outline-primary" size="sm">
                    عرض على الخريطة
                  </Button>
                </Card.Body>
              </Card>
            </Col>
          ))
        ) : (
          <p>😔 لا توجد مدارس مطابقة للفلاتر المختارة</p>
        )}
      </Row>
    </Container>
  );
}

export default Results;
