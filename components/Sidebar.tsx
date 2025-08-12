import Link from 'next/link';
import { useRouter } from 'next/router';
import {
  VscAccount,
  VscMail,
  VscGithubAlt,
  VscFiles,
  VscEdit,
  VscExtensions,
  VscSearch,
} from 'react-icons/vsc';

import Image from 'next/image';
import styles from '@/styles/Sidebar.module.css';

interface SidebarItem {
  Icon: React.ComponentType<{ size?: number; fill?: string; className?: string }>;
  path: string;
}

const sidebarTopItems: SidebarItem[] = [
  { Icon: VscFiles, path: "/" },
  // { Icon: VscGithubAlt, path: "/github" },
  { Icon: VscExtensions, path: "/projects" },
  { Icon: VscSearch, path: "/skills" },
  { Icon: VscMail, path: "/contact" },
];

const sidebarBottomItems: SidebarItem[] = [
  { Icon: VscAccount, path: '/about' },
];

const Sidebar = () => {
  const router = useRouter();

  return (
    <aside className={styles.sidebar}>
      <div className={styles.sidebarTop}>
        {sidebarTopItems.map(({ Icon, path }) => (
          <Link href={path} key={path} legacyBehavior>
            <a>
              <div
                className={`${styles.iconContainer} ${
                  router.pathname === path ? styles.active : ''
                }`}
              >
                <Icon
                  size={16}
                  fill={
                    router.pathname === path
                      ? 'rgb(225, 228, 232)'
                      : 'rgb(106, 115, 125)'
                  }
                  className={styles.icon}
                />
              </div>
            </a>
          </Link>
        ))}
      </div>
      <div className={styles.sidebarBottom}>
        {sidebarBottomItems.map(({ Icon, path }) => (
          <Link href={path} key={path} legacyBehavior>
            <a>
              <div className={styles.iconContainer}>
                <Icon
                  size={16}
                  fill={
                    router.pathname === path
                      ? 'rgb(225, 228, 232)'
                      : 'rgb(106, 115, 125)'
                  }
                  className={styles.icon}
                />
              </div>
            </a>
          </Link>
        ))}
      </div>
    </aside>
  );
};

export default Sidebar;
