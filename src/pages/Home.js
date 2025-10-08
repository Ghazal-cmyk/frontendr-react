import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Container, Row, Col, Button } from "react-bootstrap";
import { GoogleMap, LoadScript, Marker, InfoWindow } from "@react-google-maps/api";
import './Home.css'; 
import './OIP.webp';
import '../App.css' 

const mapContainerStyle = { width: "50%", height: "700px" };
const center = { lat: 31.9, lng: 35.2 };

const schools = [
  { id: 1, name: "مدرسة الإبداع", type: "خاصة", city: "رام الله", lat: 31.9021, lng: 35.1956 },
  { id: 2, name: "مدرسة التفوق", type: "حكومية", city: "نابلس", lat: 32.2211, lng: 35.2620 },
  { id: 3, name: "مدرسة المستقبل", type: "وكالة", city: "القدس", lat: 31.7683, lng: 35.2137 },
];

function Home() {
  const [selected, setSelected] = useState(null);
  const apiKey = process.env.REACT_APP_GOOGLE_MAPS_API_KEY;

  return (
    <div className="home-background">
      <Container>
        <Row className="align-items-center">
          {/* الخريطة */}
          <Col md={6} className="mb-4 mb-md-0">
            {apiKey ? (
              <LoadScript googleMapsApiKey={apiKey}>
                <GoogleMap mapContainerStyle={mapContainerStyle} center={center} zoom={8}>
                  {schools.map((school) => (
                    <Marker
                      key={school.id}
                      position={{ lat: school.lat, lng: school.lng }}
                      onClick={() => setSelected(school)}
                      icon={
                        window.google
                          ? {
                              url: "https://maps.google.com/mapfiles/ms/icons/school.png",
                              scaledSize: new window.google.maps.Size(25, 25),
                            }
                          : undefined
                      }
                    />
                  ))}

                  {selected && (
                    <InfoWindow
                      position={{ lat: selected.lat, lng: selected.lng }}
                      onCloseClick={() => setSelected(null)}
                    >
                      <div style={{ textAlign: "center" }}>
                        <h6>{selected.name}</h6>
                        <p>النوع: {selected.type} <br /> المدينة: {selected.city}</p>
                      </div>
                    </InfoWindow>
                  )}
                </GoogleMap>
              </LoadScript>
            ) : (
              <p style={{ color: "red" }}>المفتاح غير موجود</p>
            )}
          </Col>

          {/* البحث */}
          <Col md={6} className="text-md-end text-center">
            <h1 className="mb-3 ">ابحث عن أفضل مدرسة لطفلك</h1>
            <p className="mb-4">
              Find My School يساعدك على اختيار المدرسة المناسبة بسهولة وسرعة مع إمكانية الحجز.
            </p>
            <Link to="/search">
              <Button variant="primary" size="lg"className="search-btn">
                ابدأ البحث الآن
              </Button>
            </Link>
          </Col>
        </Row>
      </Container>
    </div>
  );
}

export default Home;
