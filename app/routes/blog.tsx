import styles from 'highlight.js/styles/github-dark-dimmed.css?url';
import { type LinksFunction, Outlet } from 'react-router';

export const links: LinksFunction = () => {
  return [
    {
      rel: 'stylesheet',
      href: styles,
    },
  ];
};

export default function Blogs() {
  return <Outlet />;
}
