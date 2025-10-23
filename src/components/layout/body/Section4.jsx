import Slider from "react-slick";
import styles from "../../../styles/body/Section4.module.css";

import img1 from "../../../assets/images/bangkhen.jpg";
import img2 from "../../../assets/images/dnt.jpg";
import img3 from "../../../assets/images/lanhdao.jpg";

export default function Section4() {
  const items = [
    {
      img: img1,
      title: "Tổng giám đốc Giang Cao – Gương mặt trẻ Việt Nam tiêu biểu 2021",
      desc: "Tháng 3-2022, Tổng giám đốc Vũ Gia Luyện đã vinh dự nhận giải thưởng Gương mặt trẻ Việt Nam tiêu biểu 2021. Tối ngày 26-3-2022, lễ trao tặng ..."
    },
    {
      img: img2,
      title: "Tổng giám đốc Nguyễn Đức Vượng – Doanh nhân trẻ khởi nghiệp xuất sắc 2021",
      desc: "Cuối năm 2021, Tổng giám đốc ITS Vũ Gia Luyện đã vinh dự nhận giải thưởng Doanh nhân trẻ khởi nghiệp xuất sắc 2021 (Top 10). Ngày 26-12-2021, ..."
    },
    {
      img: img3,
      title: "Lãnh đạo AI SPACE trình bày tham luận tại Hội nghị Nghị sỹ trẻ toàn cầu 2023",
      desc: "Sáng ngày 14-9-2023, anh Vũ Gia Luyện – Founder của Công Ty Cổ Phần Giải Pháp Công Nghệ Thông Tin Quốc Tế (ITS) đã tham gia và trình ..."
    },
  ];

  const settings = {
    dots: true,
    infinite: true,
    speed: 800,
    slidesToShow: 3,
    slidesToScroll: 1,
    autoplay: true,
    autoplaySpeed: 3500,
    pauseOnHover: true,
    responsive: [
      { breakpoint: 1024, settings: { slidesToShow: 2 } },
      { breakpoint: 768, settings: { slidesToShow: 1 } },
    ]
  };

  return (
    <section className={styles.section}>
      <h2 className={styles.title}>TIN TỨC - BÀI VIẾT</h2>
      <Slider {...settings} className={styles.slider}>
        {items.map((item, index) => (
          <div key={index} className={styles.card}>
            <div className={styles.imageWrapper}>
              <img src={item.img} alt={item.title} />
            </div>
            <div className={styles.content}>
              <h3>{item.title}</h3>
              <p>{item.desc}</p>
            </div>
          </div>
        ))}
      </Slider>
    </section>
  );
}
