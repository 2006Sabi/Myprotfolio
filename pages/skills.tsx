import { useEffect, useState } from 'react';
import styles from '../styles/SkillsPage.module.css';
import { IoLogoReact } from "react-icons/io5";
import { FaNode } from "react-icons/fa6";
import { SiTypescript } from "react-icons/si";
import { SiPython } from "react-icons/si";
import { SiJavascript } from "react-icons/si";
import { SiMongodb } from "react-icons/si";
import { SiDocker } from "react-icons/si";
import { FaGithub } from "react-icons/fa6";
import { FaAws } from "react-icons/fa6";
import { IoLogoHtml5 } from "react-icons/io5"; 
import { IoLogoCss3 } from "react-icons/io5";
import { SiExpress } from "react-icons/si";
import { DiLinux } from "react-icons/di";
import { MdOutlineEngineering } from "react-icons/md";
import { PiNetwork } from "react-icons/pi";
import { TbBrandCpp } from "react-icons/tb";
import { FaDatabase } from "react-icons/fa6";
import { LiaLanguageSolid } from "react-icons/lia";
import { GiAtomCore } from "react-icons/gi";
import { TbBrandVscode } from "react-icons/tb";
import { SiCanva } from "react-icons/si";
import { FaGitAlt } from "react-icons/fa";
import { SiPostman } from "react-icons/si";
const skillsData = [
  {
    category: "Languages",
    icon: LiaLanguageSolid,
    skills: [
      { name: "CPP", icon: TbBrandCpp },
      { name: "Python", icon: SiPython },
      { name: "JavaScript", icon: SiJavascript },
    ],
  },
  {
    category: "Core Subjects",
    icon: GiAtomCore,
    skills: [
      { name: "Networks", icon: PiNetwork },
      { name: "OS", icon: DiLinux },
      { name: "DSA", icon: FaDatabase },
      { name: "DBMS", icon: FaDatabase },
    ],
  },
  {
    category: "Frontend",
    icon: IoLogoReact,
    skills: [
      { name: "HTML", icon: IoLogoHtml5 },
      { name: "CSS", icon: IoLogoCss3 },
      { name: "React", icon: IoLogoReact },
      { name: "TypeScript", icon: SiTypescript },
    ],
  },
  {
    category: "Backend",
    icon: FaNode,
    skills: [
      { name: "Node.js", icon: FaNode },
      { name: "Express.js", icon: SiExpress },
      { name: "MongoDB", icon: SiMongodb },
    ],
  },
  {
    category: "DevOps Basics",
    icon: SiDocker,
    skills: [
      { name: "Linux", icon: DiLinux },
      { name: "SE", icon: MdOutlineEngineering },
      { name: "Docker", icon: SiDocker },
      { name: "Git", icon: FaGithub },
      { name: "AWS", icon: FaAws },
    ],
  },
  {
    category: "Tools",
    icon: SiDocker,
    skills: [
      { name: "VS Code", icon: TbBrandVscode },
      { name: "Canva", icon: SiCanva },
      { name: "Git", icon: FaGitAlt },
      { name: "GitHub", icon: FaGithub },
      { name: "Postman", icon: SiPostman },
    ],
  },
];

const SkillsPage = () => {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true);
  }, []);

  if (!isClient) {
    return (
      <>
        <div className={styles.skillsGrid}>
          {skillsData.map(({ category, skills }) => (
            <div key={category} className={styles.skillBox}>
              <h2 className={styles.skillBoxTitle}>
                <span style={{ width: 24, height: 24, display: 'inline-block' }} />
                {category}
              </h2>
              <div className={styles.skillsList}>
                {skills.map(({ name }) => (
                  <div key={name} className={styles.skillItem}>
                    <span style={{ width: 16, height: 16, display: 'inline-block' }} />
                    <span>{name}</span>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>
      </>
    );
  }

  return (
    <>
      <div className={styles.skillsGrid}>
        {skillsData.map(({ category, icon: CategoryIcon, skills }) => (
          <div key={category} className={styles.skillBox}>
            <h2 className={styles.skillBoxTitle}>
              <CategoryIcon size={24} />
              {category}
            </h2>
            <div className={styles.skillsList}>
              {skills.map(({ name, icon: SkillIcon }) => (
                <div key={name} className={styles.skillItem}>
                  <SkillIcon size={16} />
                  <span>{name}</span>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </>
  );
};

export default SkillsPage;
