import styles from '@/styles/ContactCode.module.css';

const contactItems = [
    // {
    //   social: 'website',
    //   link: 'nitinranganath.com',
    //   href: 'https://nitinranganath.com',
    // },
  {
    social: "email",
    link: "sabishree06@gmail.com",
    href: "mailto:sabishree06@gmail.com",
  },
  {
    social: "github",
    link: "2006Sabi",
    href: "https://github.com/2006Sabi",
  },
  {
    social: "linkedin",
    link: "sabishree",
    href: "https://www.linkedin.com/in/sabishree-r-6a1481291",
  },
  // {
  //   social: "twitter",
  //   link: "iamnitinr",
  //   href: "https://www.twitter.com/iamnitinr",
  // },
  // {
  //   social: "telegram",
  //   link: "iamnitinr",
  //   href: "https://t.me/iamnitinr",
  // },
  // {
  //   social: "peerlist",
  //   link: "nitinranganath",
  //   href: "https://peerlist.io/nitinranganath",
  // },
];

const ContactCode = () => {
  return (
    <div className={styles.code}>
      <p className={styles.line}>
        <span className={styles.className}>.socials</span> &#123;
      </p>
      {contactItems.map((item, index) => (
        <p className={styles.line} key={index}>
          &nbsp;&nbsp;&nbsp;{item.social}:{' '}
          <a href={item.href} target="_blank" rel="noopener">
            {item.link}
          </a>
          ;
        </p>
      ))}
      <p className={styles.line}>&#125;</p>
    </div>
  );
};

export default ContactCode;
