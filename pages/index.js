import { motion } from 'framer-motion';
import NavBar from '../components/NavBar';
import styles from '../styles/Home.module.scss';

const features = [
  {
    title: 'Sticky navigation',
    body: 'Stays in view while you scroll so primary actions are always one tap away.',
  },
  {
    title: 'Anchor links',
    body: 'Jumps to key sections without page reloads -- perfect for single-page flows.',
  },
  {
    title: 'Responsive by default',
    body: 'Wraps neatly on tablets and phones with tap-friendly targets.',
  },
  {
    title: 'CTA slots ready',
    body: 'Two buttons you can point at signups, demos, or whatever matters most.',
  },
];

export default function Home() {
  return (
    <>
      <NavBar />

      <main id="top" className={styles.page}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0.14, 0.3, 1] }}
          className={styles.hero}
        >
          <span className={styles.hero__pill}>Navigation ready</span>
          <h1 className={styles.hero__title}>Welcome to Next.js</h1>
          <p className={styles.hero__copy}>Start building your app with Next.js, SCSS, and Framer Motion.</p>

          <div className={styles.hero__actions}>
            <a href="#features" className={`${styles.btn} ${styles['btn--primary']}`}>
              Explore features
            </a>
            <a href="#contact" className={`${styles.btn} ${styles['btn--ghost']}`}>
              Contact the team
            </a>
          </div>
        </motion.div>

        <section id="features" className={styles.section}>
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>Navigation highlights</h2>
            <p className={styles.section__lede}>Built to stay visible, be clickable, and adapt to any screen size.</p>
          </div>

          <div className={styles['feature-grid']}>
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                className={styles['feature-card']}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index, duration: 0.3, ease: [0.4, 0.14, 0.3, 1] }}
              >
                <h3 className={styles['feature-card__title']}>{item.title}</h3>
                <p className={styles['feature-card__body']}>{item.body}</p>
              </motion.div>
            ))}
          </div>
        </section>

        <section id="contact" className={styles.section}>
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>Wire your contact path</h2>
            <p className={styles.section__lede}>Swap in your form, Calendly link, or helpdesk email.</p>
          </div>

          <div className={`${styles['contact-card']} ${styles.contact}`}>
            <p className={styles.contact__note}>
              The navigation buttons already point here. Replace this copy with your preferred contact
              details or embed a form component.
            </p>
            <p className={styles.contact__note}>
              Tip: update the button targets in `components/NavBar.js` once you know the final routes.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
