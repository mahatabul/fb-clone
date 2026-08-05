import styles from "./Login.module.css";
import logo from "../../res/logo/facebook-logo.png";
import img1 from "../../res/assets/grp1.webp";
import img2 from "../../res/assets/grp2.jpg";
import img3 from "../../res/assets/grp3.avif";

export default function Login() {
  return (
    <>
      <div className={styles.container}>
        <img className={styles.fblogo} src={logo} alt="fb logo" />

        <div>
          <img className={styles.grpphoto} src={img1} alt="" />
          <img className={styles.grpphoto} src={img2} alt="" />
          <img className={styles.grpphoto} src={img3} alt="" />
        </div>

        <p className={styles.para}>
          <span className={styles.explorethings}>Explore </span>{" "}
          <span className={styles.explorethings}>the things</span>
          <span className={styles.youlove}>you love.</span>
        </p>
      </div>
    </>
  );
}
