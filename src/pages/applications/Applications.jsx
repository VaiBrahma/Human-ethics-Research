import BgImage from '../../components/bgImage/BgImage';
import SecondaryTabsStatus from '../../components/secondaryTabs/SecondaryTabsStatus';
import styles from './Applications.module.css';

const Applications = () => {
  return (
    <div className={styles.container}>
       <BgImage text="Applications" />

      <div className={`${styles.subcontainer}`}>

        <div className={`${styles.form}`} id='form'>
          <div className={`${styles.title}`}>Form</div>
        </div>

        <div className={`${styles.status}`} id='status'>
          <div className={`${styles.title}`}>Status</div>
          <SecondaryTabsStatus/>
        </div>

      </div>
    </div>
  );
};

export default Applications;