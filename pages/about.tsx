import styles from '@/styles/AboutPage.module.css';

const AboutPage = () => {
  return (
    <div className={styles.container}>
      <div className={styles.content}>
        <h1 className={styles.title}>Sabishree</h1>
        <div className={styles.subtitle}>
          Full-Stack Developer | MERN Stack Enthusiast
        </div>

        <div className={styles.aboutContent}>
          <section className={styles.section}>
            <p className={styles.paragraph}>
              Hey! I&apos;m Sabishree from Pollachi, India — a passionate
              Computer Science and Engineering student at{" "}
              <span className={styles.highlight}>
                Sri Eshwar College of Engineering
              </span>
              . I specialize in building modern, scalable, and user-friendly
              applications using the{" "}
              <span className={styles.highlight}>MERN Stack</span>.
            </p>
            <p className={styles.paragraph}>
              While I&apos;m skilled in frontend development with{" "}
              <span className={styles.highlight}>React</span>, I also work
              extensively with{" "}
              <span className={styles.highlight}>
                Node.js, Express.js, and MongoDB 
              </span>
               to create robust backend architectures. I&apos;ve completed over{" "}
              <span className={styles.highlight}>400 LeetCode problems</span>{" "}
              with a ranking above 1400, which has strengthened my
              problem-solving skills.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Projects</h2>
            <p className={styles.paragraph}>
              I have built impactful projects like{" "}
              <span className={styles.highlight}>SkillSphere</span> – a
              personalized learning platform,{" "}
              <span className={styles.highlight}>
                Customized Product Platform
              </span>{" "}
              – an eCommerce site with multi-step product customization, and{" "}
              <span className={styles.highlight}>AgriRent</span> – a platform
              for renting agricultural equipment and purchasing farming
              supplies. These projects combine strong backend logic with
              intuitive UI to deliver real-world solutions.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Skills & Experience</h2>
            <p className={styles.paragraph}>
              Skilled in{" "}
              <span className={styles.highlight}>JavaScript (ES6+)</span>,
              <span className={styles.highlight}> React.js</span>,
              <span className={styles.highlight}> Node.js</span>,
              <span className={styles.highlight}> Express.js</span>, and
              <span className={styles.highlight}> MongoDB</span>. Proficient in
              building REST APIs, integrating payment gateways like Razorpay,
              and working with third-party APIs like Twilio WhatsApp. Also
              experienced in version control with Git & GitHub.
            </p>
          </section>

          <section className={styles.section}>
            <h2 className={styles.sectionTitle}>Beyond Code</h2>
            <p className={styles.paragraph}>
              When I&apos;m not coding, I love reading books, exploring new
              technologies, and enhancing my skills through personal projects. I
              also enjoy solving competitive programming problems and finding
              creative solutions to real-world challenges.
            </p>
          </section>
        </div>
      </div>
    </div>
  );
};

export async function getStaticProps() {
  return {
    props: { title: 'About' },
  };
}

export default AboutPage;
