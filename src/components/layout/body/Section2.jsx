import { useCallback } from "react";
import { loadFull } from "tsparticles";
import { Particles } from "react-tsparticles";
import { useNavigate } from "react-router-dom";

import styles from "../../../styles/body/Section2.module.css";
import img1 from "../../../assets/images/callbot.jpg";
import img2 from "../../../assets/images/callbot.jpg";
import img3 from "../../../assets/images/callbot.jpg";
import img4 from "../../../assets/images/callbott.jpg";
import img5 from "../../../assets/images/callbott.jpg";
import img6 from "../../../assets/images/callbott.jpg";

export default function Section2() {
  const navigate = useNavigate(); // ✅ Thêm hook điều hướng

  const items = [
    {
      imgFront: img1,
      imgBack: img4,
      title: "AI Callbot nền tảng cho Telesale & Chăm sóc khách hàng",
      path: "/aicallbot",
    },
    {
      imgFront: img2,
      imgBack: img5,
      title: "OMIQC - Nền tảng chăm sóc khách hàng đa kênh AI",
      path: "/omicxai",
    },
    {
      imgFront: img3,
      imgBack: img6,
      title: "CallBot QC - Nền tảng giám sát tổng đài thông minh",
      path: "/analystqc",
    },
  ];

  const handleCardClick = (path) => {
    navigate(path);
  };

  const particlesInit = useCallback(async (engine) => {
    await loadFull(engine);
  }, []);

  const particlesLoaded = useCallback(async (container) => {
    console.log(container);
  }, []);

  return (
    <section className={styles.section}>
      {/* --- Nền hiệu ứng particles --- */}
      <Particles
        id="tsparticles"
        init={particlesInit}
        loaded={particlesLoaded}
        options={{
          fullScreen: { enable: false },
          background: { color: { value: "transparent" } },
          fpsLimit: 60,
          interactivity: {
            events: { onHover: { enable: true, mode: "repulse" }, resize: true },
          },
          particles: {
            color: { value: ["#00bcd4", "#ff9800", "#8bc34a"] },
            links: {
              enable: true,
              color: "#333",
              distance: 120,
              opacity: 0.2,
              width: 1,
            },
            move: { enable: true, speed: 1.5, random: true },
            number: { value: 60, density: { enable: true, area: 800 } },
            opacity: { value: 0.6 },
            shape: { type: "circle" },
            size: { value: { min: 1, max: 4 } },
          },
          detectRetina: true,
        }}
        className={styles.particles}
      />

      {/* --- Tiêu đề --- */}
      <h2 className={styles.title}>GIẢI PHÁP VIỄN THÔNG</h2>
      <div className={styles.diviline}>
        <span>
          <div></div>
          <div></div>
          <div></div>
        </span>
      </div>
      <p className={styles.subtitle}>
        Các giải pháp viễn thông nổi bật của AI SPACE
      </p>

      {/* --- Lưới card --- */}
      <div className={styles.grid}>
        {items.map((item, index) => (
          <div
            key={index}
            className={styles.card}
            onClick={() => handleCardClick(item.path)} // ✅ Gắn sự kiện click
          >
            <div className={styles.imageWrapper}>
              <img
                src={item.imgFront}
                alt={item.title}
                className={styles.imageFront}
              />
              <img
                src={item.imgBack}
                alt={item.title}
                className={styles.imageBack}
              />
            </div>
            <p className={styles.cardTitle}>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
