import styles from "@/styles/AboutPage.module.css";

const AboutPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Sabishree R</h1>

        <div className={styles.subtitle}>
          Software Developer | MERN Stack Developer
        </div>

        <div className={styles.aboutContent}>
          <section className={styles.section}>
            <p className={styles.paragraph}>
              Hi! I&apos;m <span className={styles.highlight}>Sabishree R</span>
              , a passionate Computer Science Engineering student with a strong
              interest in building scalable web applications and solving
              real-world problems through technology.
            </p>

            <p className={styles.paragraph}>
              I specialize in the{" "}
              <span className={styles.highlight}>
                MERN Stack (MongoDB, Express.js, React.js, and Node.js)
              </span>{" "}
              and enjoy creating responsive, user-friendly, and efficient
              applications. My experience includes developing full-stack
              projects with a strong focus on clean code, performance, and user
              experience.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Projects</h2>

            <p className={styles.paragraph}>
              I have developed several full-stack applications that address
              real-world challenges while enhancing my expertise in modern web
              development.
              <span className={styles.highlight}> HostelHub</span> is a hostel
              management system that automates room allocation and streamlines
              hostel administration with secure role-based access.{" "}
              <span className={styles.highlight}>GiftTimez</span> is a
              personalized e-commerce platform that allows users to customize
              gifts, manage wishlists and shopping carts, and place secure
              orders through an intuitive interface.{" "}
              <span className={styles.highlight}>SkillSphere</span> is an
              interactive learning platform designed to provide personalized
              educational experiences with organized learning resources and an
              engaging user interface.{" "}
              <span className={styles.highlight}>AgriRent</span> is a digital
              marketplace that enables farmers to rent agricultural equipment
              and purchase farming supplies efficiently, making modern farming
              resources more accessible. Through these projects, I have gained
              hands-on experience in full-stack development, REST API design,
              authentication, database management, responsive UI development,
              and building scalable, user-centric applications.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Skills & Expertise</h2>

            <p className={styles.paragraph}>
              My technical expertise includes{" "}
              <span className={styles.highlight}>JavaScript (ES6+)</span>,
              <span className={styles.highlight}> React.js</span>,
              <span className={styles.highlight}> Node.js</span>,
              <span className={styles.highlight}> Express.js</span>,
              <span className={styles.highlight}> MongoDB</span>,
              <span className={styles.highlight}> HTML5</span>,
              <span className={styles.highlight}> CSS3</span>,
              <span className={styles.highlight}> Tailwind CSS</span>, and
              <span className={styles.highlight}> Git & GitHub</span>. I have a
              strong foundation in{" "}
              <span className={styles.highlight}>
                Data Structures & Algorithms
              </span>
              ,
              <span className={styles.highlight}>
                {" "}
                Object-Oriented Programming
              </span>
              ,<span className={styles.highlight}> DBMS</span>,
              <span className={styles.highlight}> Operating Systems</span>,
              <span className={styles.highlight}> Computer Networks</span>, and
              <span className={styles.highlight}> SQL</span>. I am passionate
              about developing scalable full-stack applications, designing
              secure REST APIs, and writing clean, maintainable code that
              delivers reliable and user-friendly solutions.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>My Goal</h2>

            <p className={styles.paragraph}>
              I continuously expand my skills by exploring modern technologies,
              building personal projects, and learning industry best practices.
              My goal is to grow as a software engineer by developing impactful
              products that solve meaningful problems and create value for
              users.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Beyond Code</h2>

            <p className={styles.paragraph}>
              Outside of coding, I enjoy exploring emerging technologies,
              improving my problem-solving skills, and experimenting with new
              development tools. I&apos;m always eager to learn, grow, and take
              on new challenges.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export async function getStaticProps() {
  return {
    props: { title: "About" },
  };
}

export default AboutPage;
