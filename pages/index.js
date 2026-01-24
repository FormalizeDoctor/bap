import { motion } from 'framer-motion';
import styles from '../styles/Home.module.scss';

export default function Home() {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.5 }}
      className={styles.container}
    >
      <h1>Welcome to Next.js</h1>
      <p>Start building your app with Next.js, SCSS, and Framer Motion!</p>
    </motion.div>
  );
}