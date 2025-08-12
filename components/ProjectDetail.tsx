import Image from 'next/image';
import Link from 'next/link';
import { Project } from '@/data/projects';
import styles from '@/styles/ProjectDetail.module.css';

interface ProjectDetailProps {
  project: Project;
}

const ProjectDetail = ({ project }: ProjectDetailProps) => {
  const { details } = project;

  return (
    <div className={styles.container}>
      <div className={styles.header}>
        <div className={styles.projectIcon}>
          <Image
            src={project.logo}
            alt={project.title}
            width={64}
            height={64}
            className={styles.logo}
          />
        </div>
        <div className={styles.titleSection}>
          <h1>{project.title}</h1>
          <p className={styles.description}>{project.description}</p>
        </div>
      </div>

      <div className={styles.content}>
        <div className={styles.section}>
          <h2>Overview</h2>
          <p>{details.overview}</p>
        </div>

        <div className={styles.section}>
          <h2>Key Features</h2>
          <ul>
            {details.features.map((feature, index) => (
              <li key={index}>{feature}</li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2>Technical Architecture</h2>
          <div className={styles.techStack}>
            {details.techStack.map((tech, index) => (
              <span key={index} className={styles.tech}>
                {tech}
              </span>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2>User Roles & Access</h2>
          <div className={styles.roles}>
            {details.userRoles.map((role, index) => (
              <div key={index} className={styles.role}>
                <h4>{role.role}</h4>
                <p>{role.description}</p>
              </div>
            ))}
          </div>
        </div>

        <div className={styles.section}>
          <h2>Challenges</h2>
          <ul>
            {details.challenges.map((challenge, index) => (
              <li key={index}>{challenge}</li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2>Future Enhancements</h2>
          <ul>
            {details.futureEnhancements.map((enhancement, index) => (
              <li key={index}>{enhancement}</li>
            ))}
          </ul>
        </div>

        <div className={styles.section}>
          <h2>Repository</h2>
          <Link
            href={project.link}
            target="_blank"
            rel="noopener noreferrer"
            className={styles.repoLink}
          >
            View on GitHub →
          </Link>
        </div>
      </div>
    </div>
  );
};

export default ProjectDetail;
