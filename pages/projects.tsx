import { useState } from 'react';
import ProjectsSidebar from '@/components/ProjectsSidebar';
import ProjectDetail from '@/components/ProjectDetail';
import { projects } from '@/data/projects';
import styles from '@/styles/ProjectsPage.module.css';

const ProjectsPage = () => {
  const [selectedProject, setSelectedProject] = useState<string | null>(projects[0]?.slug || null);

  const handleProjectSelect = (slug: string) => {
    setSelectedProject(slug);
  };

  const currentProject = projects.find(p => p.slug === selectedProject);

  return (
    <div className={styles.layout}>
      <ProjectsSidebar 
        selectedProject={selectedProject}
        onProjectSelect={handleProjectSelect}
      />
      
      <div className={styles.content}>
        {currentProject ? (
          <ProjectDetail project={currentProject} />
        ) : (
          <div className={styles.emptyState}>
            <h1>Select a project to view details</h1>
            <p>Choose a project from the sidebar to see its details and repository link.</p>
          </div>
        )}
      </div>
    </div>
  );
};

export async function getStaticProps() {
  return {
    props: { title: 'Projects' },
  };
}

export default ProjectsPage;
