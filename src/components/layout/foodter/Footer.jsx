import styles from "../../../styles/foodter/Footer.module.css";
import logo from "../../../assets/logo/logoAI.png";

export default function Footer() {
  return (
    <footer className={styles.footer}>
      <div className={styles.container}>
        {/* Cột 1 - Logo & thông tin */}
        <div className={styles.col}>
          <img src={logo} alt="Logo" className={styles.logo} />
          <ul className={styles.info}>
            <li>📍 Địa chỉ: Tầng 03, Tòa NO1-T3, Ngoại Giao Đoàn, Đ. Hoàng Minh Thảo, P. Xuân Đỉnh, Hà Nội</li>
            <li>🏢 Chi nhánh: 402 Nguyễn Kiệm, phường Đức Nhuận, TP Hồ Chí Minh</li>
            <li>☎ Hotline: 0962510256</li>
            <li>✉ Email: info@interits.com - vugialuyen@interits.com</li>
          </ul>
        </div>

        {/* Cột 2 - Dịch vụ */}
        <div className={styles.col}>
          <h3>Dịch vụ</h3>
          <ul>
            <li>Dịch vụ thoại Mobile SIP</li>
            <li>Dịch vụ Voice Brandname</li>
            <li>Dịch vụ Viettel Cloud</li>
          </ul>
        </div>

        {/* Cột 3 - Giải pháp CNTT */}
        <div className={styles.col}>
          <h3>Giải pháp CNTT</h3>
          <ul>
            <li>Callbot</li>
            <li>Voice Biometrics</li>
            <li>Viet Signature</li>
            <li>Video KYC</li>
            <li>Voice Emotion - Smart QA</li>
            <li>Camera AI</li>
            <li>Hot Alarm</li>
          </ul>
        </div>

        {/* Cột 4 - GP viễn thông */}
        <div className={styles.col}>
          <h3>GP viễn thông</h3>
          <ul>
            <li>Hệ thống Voice Brandname</li>
            <li>Hệ thống SIP Trunking</li>
            <li>Hệ thống RCS Core</li>
            <li>Hệ thống Data Sponsor</li>
          </ul>
        </div>

        {/* Cột 5 - Giới thiệu */}
        <div className={styles.col}>
          <h3>Giới thiệu</h3>
          <ul>
            <li>Liên hệ</li>
            <li>Tin tức</li>
            <li>Tải về</li>
            <li>Bảo mật</li>
            <li>Youtube</li>
            <li>Linkedin</li>
            <li>Facebook</li>
          </ul>
        </div>
      </div>

      {/* Bản quyền */}
      <div className={styles.copyright}>
        © Bản quyền thuộc về Công ty AI SPACE
      </div>
    </footer>
  );
}
