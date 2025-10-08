import React from "react";
import { Container, Row, Col, Card } from "react-bootstrap";

function About() {
  return (
    <Container className="my-5" dir="rtl">
      <h2 className="text-center mb-4 fw-bold">من نحن</h2>
      <Row className="g-4">
        
        
        <Col md={6}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title>✨ التعريف</Card.Title>
              <Card.Text>
                منصة <strong>Find My School</strong> انطلقت لتجعل عملية اختيار المدرسة لطفلك أسهل وأسرع، 
                من خلال جمع كل المعلومات اللي بتحتاجها في مكان واحد.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

       
        <Col md={6}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title>🎯 هدفنا</Card.Title>
              <Card.Text>
                نساعد الأهالي والطلاب يوصلوا للمدرسة المناسبة لهم سواء من ناحية الموقع، الرسوم،
                أو الأنشطة والخدمات. هدفنا نقدم صورة واضحة تساعدك تتخذ القرار بثقة.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

        
        <Col md={6}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title>🛠️ ما الذي نقدمه؟</Card.Title>
              <ul>
                <li>بحث سهل وسريع باستخدام الفلاتر.</li>
                <li>صفحات خاصة بكل مدرسة مع تفاصيل شاملة.</li>
                <li>إمكانية الحجز الإلكتروني للمقاعد.</li>
                <li>لوحة تحكم للمدارس لتحديث بياناتها.</li>
              </ul>
            </Card.Body>
          </Card>
        </Col>

      
        <Col md={6}>
          <Card className="shadow-sm border-0 h-100">
            <Card.Body>
              <Card.Title>🚀 رؤيتنا</Card.Title>
              <Card.Text>
                نطمح أن نكون المنصة الأولى في فلسطين لاختيار المدارس،
                ونوفر تجربة سهلة وبسيطة لكل الأهالي والطلاب.
              </Card.Text>
            </Card.Body>
          </Card>
        </Col>

      </Row>
    </Container>
  );
}

export default About;
