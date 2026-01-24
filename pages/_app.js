import 'normalize.css';
import '../styles/global.scss';
import ScrollManager from '../components/ScrollManager';
import ScrollToTop from '../components/ScrollToTop';
import useDynamicBackground from '../hooks/useDynamicBackground';

export default function MyApp({ Component, pageProps }) {
  useDynamicBackground();

  return (
    <>
      <ScrollManager />
      <ScrollToTop />
      <Component {...pageProps} />
    </>
  );
}
