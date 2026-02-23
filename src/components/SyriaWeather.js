// Libs
import { useState } from "react";
import "./SyriaWeather.css";
import { useNavigate } from "react-router-dom";
// components
import Header from "./Header";
// mui
import { Login } from "@mui/icons-material";
import { Typography } from "@mui/material";

function SyriaWeather() {
  const navigate = useNavigate();
  const [activeItem, setActiveItem] = useState(1);

  const data = [
    {
      id: 1,
      url: `${process.env.PUBLIC_URL}/images/sy.jpg`,
      name: "Syria",
      shortName: "Syria",
    },
    {
      id: 2,
      url: `${process.env.PUBLIC_URL}/images/bg1.avif`,
      name: "Temperatures",
      shortName: "Temp",
    },
    {
      id: 3,
      url: `${process.env.PUBLIC_URL}/images/damascus.jpeg`,
      name: "Syria Cities",
      shortName: "Cities",
    },
  ];

  const handleHover = (id) => {
    if (activeItem !== id) setActiveItem(id);
  };

  const handleHoverRemove = () => {
    if (activeItem !== 1) setActiveItem(1);
  };

  return (
    <>
      <Header>
        <div className="marquee-container">
          <Typography className="marquee-text">
            Welcome to our website, Our site provides all weather services
            within the Syrian region.
          </Typography>
        </div>
      </Header>

      <main className="app-container">
        <div className="wrapper">
          <div className="content-wrapper">
            {/* القسم الأيسر */}
            <div className="left-section">
              <div className="texts-wrapper">
                <h1 className="main-title">Weather.</h1>
                <h1 className="main-title">Temperatures.</h1>
                <h1 className="main-title">Times.</h1>
              </div>

              <div className="login-card" onClick={() => navigate("/auth")}>
                <span className="btn-start-text">Sign in</span>
                <button className="btn-start">
                  <Login fontSize="large" />
                </button>
              </div>
            </div>

            {/* القسم الأيمن (معرض الصور) */}
            <div className="right-section">
              {data.map((item) => {
                const isActive = item.id === activeItem;
                const isFirst = item.id === 1;

                return (
                  <div
                    className={`item-wrapper ${isActive ? "active" : ""}`}
                    key={item.id}
                    onMouseOver={() => handleHover(item.id)}
                    onMouseLeave={handleHoverRemove}
                    style={{ flex: isActive ? 4 : 1 }}
                  >
                    <div
                      className="item-bg"
                      style={{
                        backgroundImage: `url(${item.url})`,
                      }}
                    >
                      {/* تدرج لوني أسود أسفل الصورة لتوضيح النص */}
                      <div className="item-overlay"></div>

                      {/* النص الأفقي (يظهر عند التمدد) */}
                      <div
                        className={`details-horizontal ${isActive ? "show" : "hide"}`}
                      >
                        <p>{item.name}</p>
                      </div>

                      {/* النص العمودي (يظهر عند الانكماش) */}
                      {!isFirst && (
                        <div
                          className={`details-vertical ${isActive ? "hide" : "show"}`}
                        >
                          <p>{item.shortName}</p>
                        </div>
                      )}
                    </div>
                  </div>
                );
              })}
            </div>
          </div>
        </div>
      </main>
    </>
  );
}

export default SyriaWeather;
