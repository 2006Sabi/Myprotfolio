import Link from 'next/link';
import Image from 'next/image';
import { useRouter } from 'next/router';
import { ElementType, ReactNode } from 'react';

import styles from '@/styles/Tab.module.css';

interface TabProps {
  icon: string | ElementType;
  filename: string;
  path: string;
}

const Tab = ({ icon, filename, path }: TabProps) => {
  const router = useRouter();

  const renderIcon = (): ReactNode => {
    if (typeof icon === 'string') {
      return <Image src={icon} alt={filename} height={18} width={18} />;
    } else {
      const IconComponent = icon;
      return <IconComponent size={18} />;
    }
  };

  return (
    <Link href={path}>
      <div
        className={`${styles.tab} ${router.pathname === path && styles.active}`}
      >
        {renderIcon()}
        <p>{filename}</p>
      </div>
    </Link>
  );
};

export default Tab;
