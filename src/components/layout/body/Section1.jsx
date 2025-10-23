import { useNavigate } from 'react-router-dom';
import styles from '../../../styles/body/Section1.module.css';
import img1 from '../../../assets/images/AICB.jpg';
import img2 from '../../../assets/images/callbotai.jpg';
import img3 from '../../../assets/images/aispaceqc.jpg';
import img4 from '../../../assets/images/CRMAI.jpg';
import img5 from '../../../assets/images/RPA1.jpg';
import img6 from '../../../assets/images/callbot.jpg';

export default function Section1() {
  const navigate = useNavigate();
  
  const items = [
    { img: img1, title: 'AI Callbot nền tảng cho Telesale & Chăm sóc khách hàng' },
    { img: img2, title: 'OMIQC - Nền tảng chăm sóc khách hàng đa kênh AI' },
    { img: img3, title: 'CallBot QC - Nền tảng giám sát tổng đài thông minh' },
    { img: img4, title: 'Giải pháp CRM cho doanh nghiệp' },
    { img: img5, title: 'Phần mềm RPA - tự động hoá quy trình' },
    { img: img6, title: 'Tự động hóa quy trình' },
  ];

  // Hàm xử lý click
  const handleCardClick = (title) => {
    if (title === 'AI Callbot nền tảng cho Telesale & Chăm sóc khách hàng') {
      navigate('/aicallbot'); // Đường dẫn đến Section4.jsx
    }
    if (title === 'OMIQC - Nền tảng chăm sóc khách hàng đa kênh AI') {
      navigate('/omicxai'); // Đường dẫn đến OMICXAI.jsx
    }
    if (title === 'CallBot QC - Nền tảng giám sát tổng đài thông minh') {
      navigate('/analystqc'); // Đường dẫn đến CallBotQC.jsx
    }
    if (title === 'Giải pháp CRM cho doanh nghiệp') {
      navigate('/Crm'); // Đường dẫn đến CRM.jsx
    }
    if (title === 'Phần mềm RPA - tự động hoá quy trình') {
      navigate('/Rpa'); // Đường dẫn đến RPA.jsx
    }
  };

  return (
    <section className={styles.section}>
      <div className={styles.divider}></div>
      <h2 className={styles.title}>GIẢI PHÁP CÔNG NGHỆ THÔNG TIN</h2>
      <div className={styles.diviline}>
        <span>
          <div></div>
          <div></div>
          <div></div>
        </span>
      </div>
      <p className={styles.subtitle}>
        Các giải pháp Công nghệ thông tin nổi bật của AI SPACE
      </p>

      <div className={styles.grid}>
        {items.map((item, index) => (
          <div
            key={index}
            className={styles.card}
            onClick={() => handleCardClick(item.title)}
            style={{ cursor: 'pointer' }}
          >
            <div className={styles.imageWrapper}>
              <img src={item.img} alt={item.title} className={styles.image} />
            </div>
            <p className={styles.cardTitle}>{item.title}</p>
          </div>
        ))}
      </div>
    </section>
  );
}
