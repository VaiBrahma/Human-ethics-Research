import Home from '../../pages/home/Home';
import Footer from '../footer/Footer';
import Navbar from '../navbar/Navbar';
import styles from './Layout.module.css';

const Layout = () => {
  return (
    <div className={styles.container}>
      <Navbar/>
      <Home/>s
      <Footer/>
    </div>
  );
};

export default Layout;