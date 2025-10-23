import React, { useState } from 'react';
import styles from '../../../styles/Header/Navbar.module.css';
import { FaSearch, FaBars, FaTimes, FaChevronDown } from 'react-icons/fa';
import logo from '../../../assets/logo/aispace.jpg';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isDropdownOpen, setIsDropdownOpen] = useState(false); // ✅ Trạng thái mở dropdown

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);
  const toggleDropdown = () => setIsDropdownOpen(!isDropdownOpen);

  return (
    <header className={styles.navbar}>
      <div className={styles.container}>
        {/* Logo */}
        <div className={styles.logo}>
          <a href="/">
            <img src={logo} alt="AISPACE Logo" />
          </a>
        </div>

        {/* Nút menu cho mobile */}
        <div className={styles.mobileMenuIcon} onClick={toggleMenu}>
          {isMenuOpen ? <FaTimes /> : <FaBars />}
        </div>

        {/* Các mục menu */}
        <nav className={`${styles.navMenu} ${isMenuOpen ? styles.active : ''}`}>
          <a href="/">TRANG CHỦ</a>
          <a href="#about">GIỚI THIỆU</a>

          {/* 🔽 Menu có dropdown */}
          <div className={styles.dropdown}>
            <button className={styles.dropdownToggle} onClick={toggleDropdown}>
              SẢN PHẨM <FaChevronDown className={styles.arrowIcon} />
            </button>
            {isDropdownOpen && (
              <div className={styles.dropdownMenu}>
                 <div className={styles.dropdownColumn}>
                    <a href="/Crm">Phần mềm CRM</a>
                    <a href="Rpa">Phần mềm RPA</a>
                    <a href="#sanpham3">Phân tích dữ liệu</a>
                  </div>
                  <div className={styles.dropdownColumn}>
                    <a href="/analystqc">AI CALLBOT QC</a>
                    <a href="/omicxai">AI CALLBOT CX</a>
                    <a href="/aicallbot">CALLBOT AI</a>
                  </div>
                </div>
             
            )}
          </div>

          <a href="#news">TIN TỨC</a>
          <a href="#contact">LIÊN HỆ</a>
 
        </nav>

        {/* Thanh tìm kiếm */}
        <div className={styles.searchAndIcons}>
          <div className={styles.searchBox}>
            <input type="text" placeholder="Tìm kiếm..." />
            <button className={styles.searchButton}>
              <FaSearch />
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;
