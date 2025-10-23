import React from "react";
import styles from '../../../styles/pages/RPA/Rpa.module.css';
import { AlertTriangle } from "lucide-react";
import imgRpa from "../../../assets/images/RPA4.png";
import Rpalogistic from "../../../assets/images/RPAlogistic.png";
import RPAvideo from "../../../assets/video/RPAvideo.mp4";
import RPAvideo2 from "../../../assets/video/RPAvideo2.mp4";

import { CheckCircle2 } from "lucide-react"; // Icon check đẹp từ lucide-react

function Rpa() {
     const industryData = [
  {
    id: 'RPA1',
    industry: 'RPA trong logistics và chuỗi cung ứng',
    description: 'Tự động hóa các quy trình như quản lý đơn hàng, theo dõi vận chuyển và quản lý kho hàng để tăng hiệu quả và giảm sai sót.',
    color: '#e0f2fe', // Màu Xanh nhạt
    textColor: '#0284c7'
  },
  {
    id: 'RPA2',
    industry: 'RPA trong tài chính và kế toán',
    description: ' Tự động hóa các tác vụ như xử lý hóa đơn, đối chiếu tài khoản và báo cáo tài chính để giảm thời gian và tăng độ chính xác.',
    color: '#e0f8e9', // Màu Xanh lá nhạt
    textColor: '#16a34a'
  },
  {
    id: 'RPA3',
    industry: 'RPA trong chăm sóc khách hàng',
    description: 'Tự động hóa các quy trình như quản lý yêu cầu hỗ trợ, xử lý khiếu nại và cung cấp dịch vụ khách hàng để nâng cao trải nghiệm khách hàng.',
    color: '#fff4e6', // Màu Cam nhạt
    textColor: '#f97316'
  },
  {
    id: 'RPA4',
    industry: 'RPA trong nhân sự',
    description: 'Tự động hóa các tác vụ như tuyển dụng, quản lý hồ sơ nhân viên và xử lý lương để tăng hiệu quả và giảm sai sót.',
    color: '#ffe4e6', // Màu Hồng nhạt
    textColor: '#e11d48'
  }
  
];

    return (
        <div>
            <div className={styles.title}>
                <h1>RPA(Robotic Process Automation)</h1>
                <h2>công nghệ tự động hóa sử dụng phần mềm</h2>
            </div>

            <div className={styles.khainiem}>
                <p>Là một công nghệ tự động hóa sử dụng phần mềm (được gọi là “robot”) để tự động hóa các quy trình kinh doanh lặp đi lặp lại, thường liên quan đến việc tương tác với hệ thống phần mềm và ứng dụng. RPA cho phép tổ chức thực hiện các tác vụ mà trước đây cần sự can thiệp của con người mà không cần thay đổi cơ sở hạ tầng hiện tại.</p>
            </div>

            <div className={styles.container}>
            <div className={styles.content}>
                <h2><span className={styles.icon}>✔</span> Hoạt động trên lớp giao diện người dùng</h2>
                <h2><span className={styles.icon}>✔</span> Tự động hoá quy trình trong chuyển đổi dữ liệu, tạo báo cáo và nhiều tác vụ khác</h2>
                <h2><span className={styles.icon}>✔</span> Tương tác với nhiều hệ thống</h2>
                <h2><span className={styles.icon}>✔</span> Giảm thiểu sự sai sót</h2>
                <h2><span className={styles.icon}>✔</span> Tăng hiệu suất</h2>
                <h2><span className={styles.icon}>✔</span> Tiết kiệm được chi phí lao động</h2>
            </div>

            <div className={styles.imageRPA}>
                <img src={imgRpa} alt="RPA Illustration" className={styles.image} />
            </div>
            </div>

             <div className={styles.solutionsContainer}>
                         <h2 className={styles.mainTitle}>
                                  CallBot RPA <br /> Ứng dụng của RPA trong thực tiễn
                        </h2>
                         <div className={styles.solutionsGrid}>
                                {industryData.map((solution) => (
                                 <div 
                                      key={solution.id} 
                                      className={styles.solutionCard}
                                      style={{ '--card-accent-color': solution.color }} // Truyền màu vào CSS
                                 >
                            <div className={styles.industryTag}>
                                      <h3 style={{ color: solution.textColor }}>{solution.industry}</h3>
                            </div>
                            <div className={styles.cardContent}>
                                        <p>{solution.description}</p>
                                </div>
                            </div>
                                  ))}
                            </div>
                        </div>

              <div className={styles.container2}>
                <div className={styles.titleLogistic}>
                    <h2>RPA trong logistic và chuỗi cung ứng</h2>
                </div>

                <div className={styles.contentWrapper}>
                    {/* Video bên trái */}
                    <div className={styles.videoContainer}>
                    <video
                        src={RPAvideo}
                        className={styles.videoRPA}
                        autoPlay
                        loop
                        muted
                        playsInline
                    />
                    </div>

                    {/* Text bên phải */}
                    <div className={styles.textContainer}>
                    <h3>
                        <CheckCircle2 className={styles.icon} />
                        Xử lý đơn hàng tự động
                    </h3>
                    <h3>
                        <CheckCircle2 className={styles.icon} />
                        Quản lý kho hàng tự động
                    </h3>
                    <h3>
                        <CheckCircle2 className={styles.icon} />
                        Theo dõi và quản lý giao hàng tự động 
                    </h3>
                    <h3>
                        <CheckCircle2 className={styles.icon} />
                        Tự động hoá nhập và di chuyển dữ liệu
                    </h3>
                    <h3>
                        <CheckCircle2 className={styles.icon} />
                        Tự động quản lý dịch vụ khách hàng
                    </h3>
                    <h3>
                        <CheckCircle2 className={styles.icon} />
                        Xử lý hoá đơn tự động
                    </h3>
                    </div>
                </div>
                </div>

                <div className={styles.container3}>
      {/* --- Tiêu đề --- */}
      <div className={styles.titleFinance}>
        <h2>RPA trong tài chính và kế toán</h2>
      </div>

      {/* --- Bố cục 2 cột: Text trái - Video phải --- */}
      <div className={styles.contentWrapper2}>
        {/* Text bên trái */}
        <div className={styles.textContainer2}>
          <h3>
            <CheckCircle2 className={styles.icon} />
            Tự động lập báo cáo tài chính
          </h3>
          <h3>
            <CheckCircle2 className={styles.icon} />
            Tự động đối chiếu và nhập liệu
          </h3>
          <h3>
            <CheckCircle2 className={styles.icon} />
            Tự động tạo và gửi hoá đơn hàng loạt
          </h3>
          <h3>
            <CheckCircle2 className={styles.icon} />
            Tự động nhắc nợ
          </h3>
        </div>

        {/* Video bên phải */}
        <div className={styles.videoContainer2}>
          <video
            src={RPAvideo2}
            className={styles.videoRPA2}
            autoPlay
            loop
            muted
            playsInline
          />
        </div>
      </div>
    </div>

        </div>
    );
}
export default Rpa;