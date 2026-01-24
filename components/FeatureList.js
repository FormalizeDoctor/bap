import { motion } from 'framer-motion';
import { softTransition } from '../lib/motion';
import styles from '../styles/Home.module.scss';

const listVariants = {
  hidden: {},
  show: {
    transition: {
      staggerChildren: 0.08,
    },
  },
};

const itemVariants = {
  hidden: { opacity: 0, y: 12 },
  show: {
    opacity: 1,
    y: 0,
    transition: softTransition,
  },
};

export default function FeatureList({ items, showIndex = false, className = '' }) {
  if (!items?.length) {
    return null;
  }

  return (
    <motion.ul
      className={`${styles['feature-list']} ${className}`.trim()}
      variants={listVariants}
      initial="hidden"
      animate="show"
    >
      {items.map((item, index) => (
        <motion.li
          key={item.title}
          className={`${styles['feature-list__item']} ${showIndex ? '' : styles['feature-list__item--simple']}`.trim()}
          variants={itemVariants}
        >
          {showIndex ? (
            <span className={styles['feature-list__index']}>{String(index + 1).padStart(2, '0')}</span>
          ) : null}
          <div className={styles['feature-list__content']}>
            <h3 className={styles['feature-list__title']}>{item.title}</h3>
            <p className={styles['feature-list__body']}>{item.body}</p>
          </div>
        </motion.li>
      ))}
    </motion.ul>
  );
}
