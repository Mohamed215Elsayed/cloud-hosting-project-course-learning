"use client";
import Link from "next/link";
import { GrTechnology } from "react-icons/gr";
import styles from './header.module.css';
import { AiOutlineMenu } from "react-icons/ai";
import { IoMdClose } from "react-icons/io";
import { useState } from "react";

const Navbar = () => {
  const [toggle, setToggle] = useState(false);
  return (
    <>
      <nav className={styles.navbar}>
        <div className={styles.left}>
          <Link href="/" className={styles.logo}>
            CLOUD
            <GrTechnology />
            HOSTING
          </Link>
          <div className={styles.menu}>
            {toggle ? (<IoMdClose onClick={() => setToggle(prev => !prev)} />) : (<AiOutlineMenu onClick={() => setToggle(prev => !prev)} />)}
          </div>
          <div
            className={styles.navLinksWrapper}
            style={{
              clipPath: toggle && "polygon(0 0, 100% 0, 100% 100%, 0 100%)" || ""
            }}
          >
            <ul className={styles.navLinks}>
              <li>
                <Link onClick={() => setToggle(false)} href="/" className={styles.navLink}>
                  Home
                </Link>
              </li>
              <li>
                <Link onClick={() => setToggle(false)} href="/article" className={styles.navLink}>
                  Articles
                </Link>
              </li>
              <li>
                <Link onClick={() => setToggle(false)} href="/about" className={styles.navLink}>
                  About
                </Link>
              </li>
              <li>
                <Link onClick={() => setToggle(false)} href="/admin" className={styles.navLink}>
                  Admin Dashboard
                </Link>
              </li>
            </ul>
          </div>
        </div>

        <div className={styles.right}>
          <Link href="/register" className={styles.btn}>
            Register
          </Link>
          <Link href="/login" className={styles.btn}>
            Login
          </Link>
        </div>
      </nav>
    </>
  );
};

export default Navbar;
