import AppNav from './AppNav';
import Logo from './Logo';
import styles from './Sidebar.module.css';
import { Outlet } from 'react-router-dom';

export default function Sidebar() {
  return (
    <div className={styles.sidebar}>
        <Logo/>
        <AppNav/>
        {/* this outlet tag is reason for rendering child component */}
        <Outlet/>  
        <footer className={styles.footer}>
            <p className={styles.copyright}>&copy; Copyright {new Date().getFullYear()} by WorldWise Icc</p>
        </footer>
    </div>
  )
}
