import Head from 'next/head';

interface CustomHeadProps {
  title: string;
}

const CustomHead = ({ title }: CustomHeadProps) => {
  return (
    <Head>
      <title>{title}</title>
      <meta
        name="description"
        content="Sabishree is an avid full stack web developer building websites and applications you'd love to use"
      />
      <meta
        name="keywords"
        content="sabishree, sabi, web developer portfolio, sabi web developer, sabishree developer, mern stack, sabishree portfolio, vscode-sabishree-portfolio"
      />
      <meta property="og:title" content="Sabishree's Portfolio" />
      <meta
        property="og:description"
        content="A full-stack developer building websites that you'd like to use."
      />
      <meta property="og:url" content="https://vscode-portfolio.vercel.app" />
      <meta name="twitter:card" content="summary_large_image" />
    </Head>
  );
};

export default CustomHead;

CustomHead.defaultProps = {
  title: 'Sabishree',
};
