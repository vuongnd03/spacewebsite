import { useEffect, useState } from 'react';
import styles from '../../../styles/Header/Banner.module.css';
import banner1 from '../../../assets/images/banner.png';
import banner2 from '../../../assets/images/banner2.jpg';

export default function Banner() {
  const images = [banner1, banner2];
  const [currentIndex, setCurrentIndex] = useState(0);

  useEffect(() => {
    const interval = setInterval(() => {
      setCurrentIndex(prev => (prev + 1) % images.length);
    }, 3000);
    return () => clearInterval(interval);
  }, [images.length]);

  const handleDotClick = (index) => {
    setCurrentIndex(index);
  };

  return (
    <section className={styles.bannerSection}>
      <img
        src={images[currentIndex]}
        alt="banner"
        className={styles.bannerImage}
      />

      {/* Dấu chấm điều hướng */}
      <div className={styles.dotsContainer}>
        {images.map((_, index) => (
          <span
            key={index}
            className={`${styles.dot} ${currentIndex === index ? styles.active : ''}`}
            onClick={() => handleDotClick(index)}
          ></span>
        ))}
      </div>
    </section>
  );
}
