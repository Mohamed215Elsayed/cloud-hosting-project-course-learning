import styles from "./about.module.css";

const AboutPage = () => {
  return (
    <section className="fix-height">
      <h1 className={styles.title}>
        About This App
      </h1>
      <p  className={styles.description}>
        The best web hosting solution for your online success
      </p>
    </section>
  )
}

export default AboutPage