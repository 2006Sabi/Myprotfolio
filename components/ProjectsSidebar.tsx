import { useState } from 'react';
import Image from 'next/image';
import { projects } from '@/data/projects';
import styles from '@/styles/ProjectsSidebar.module.css';

interface ProjectsSidebarProps {
  selectedProject: string | null;
  onProjectSelect: (slug: string) => void;
}

const ProjectsSidebar = ({ selectedProject, onProjectSelect }: ProjectsSidebarProps) => {
  const [isOpen, setIsOpen] = useState(true);

  return (
    <div className={styles.sidebar}>
      <div className={styles.header}>
        <h3>Projects</h3>
        <button 
          className={styles.toggleBtn}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? '−' : '+'}
        </button>
      </div>
      
      {isOpen && (
        <div className={styles.projectsList}>
          {projects.map((project) => (
            <div 
              key={project.slug}
              className={`${styles.projectItem} ${
                selectedProject === project.slug ? styles.active : ''
              }`}
              onClick={() => onProjectSelect(project.slug)}
            >
              <div className={styles.projectIcon}>
                <Image 
                  src={project.logo} 
                  alt={project.title}
                  width={32}
                  height={32}
                  className={styles.logo}
                />
              </div>
              <div className={styles.projectInfo}>
                <h4>{project.title}</h4>
                <p>{project.description.substring(0, 50)}...</p>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default ProjectsSidebar;
