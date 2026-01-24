import Link from 'next/link';
import { motion, useScroll, useTransform } from 'framer-motion';
import NavBar from '../components/NavBar';
import styles from '../styles/Home.module.scss';

const features = [
  {
    title: 'Role-aware dashboards',
    body: 'Funders manage bursaries and review applications; applicants track submissions and statuses.',
  },
  {
    title: 'Secure by design',
    body: 'Supabase auth + row-level security keep funder data private and applications scoped to their owners.',
  },
  {
    title: 'Document workflow',
    body: 'Applicants upload supporting docs; funders verify, comment, and decide with clear audit trails.',
  },
  {
    title: 'Signals & notifications',
    body: 'Status changes and deadlines trigger alerts so no one misses a step.',
  },
];

export default function Home() {
  const { scrollYProgress } = useScroll();
  const heroParallax = useTransform(scrollYProgress, [0, 1], [0, -140]);
  const gridParallax = useTransform(scrollYProgress, [0, 1], [0, -80]);

  return (
    <>
      <NavBar />

      <main id="top" className={styles.page}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.55, ease: [0.25, 0.1, 0.25, 1] }}
          className={styles.hero}
          style={{ y: heroParallax }}
        >
          <span className={styles.hero__pill}>bap. — bursary application platform</span>
          <h1 className={styles.hero__title}>Operational tooling for modern bursary programs</h1>
          <p className={styles.hero__copy}>
            bap. gives sponsors production-grade dashboards to publish, vet, and award bursaries while applicants get a
            guided workspace with status clarity and document control.
          </p>

          <div className={styles.hero__actions}>
            <Link href="/bursaries" className={`${styles.btn} ${styles['btn--primary']}`}>
              Browse bursaries
            </Link>
            <Link href="/features" className={`${styles.btn} ${styles['btn--ghost']}`}>
              See how it works
            </Link>
          </div>
        </motion.div>

        <motion.section className={styles.section} style={{ y: gridParallax }}>
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>Built for bursary operations</h2>
            <p className={styles.section__lede}>Governed data, role-aware workflows, and calm UI built for production.</p>
          </div>

          <div className={styles['feature-grid']}>
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                className={styles['feature-card']}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index, duration: 0.4, ease: [0.25, 0.1, 0.25, 1] }}
              >
                <h3 className={styles['feature-card__title']}>{item.title}</h3>
                <p className={styles['feature-card__body']}>{item.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className={styles.section} style={{ y: gridParallax }}>
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>Need onboarding help?</h2>
            <p className={styles.section__lede}>We help teams launch quickly and stay compliant.</p>
          </div>

          <div className={`${styles['contact-card']} ${styles.contact}`}>
            <p className={styles.contact__note}>
              Set up review workflows, eligibility checks, and document templates. Our team can tailor bap. to your
              fund’s governance and audit requirements.
            </p>
            <p className={styles.contact__note}>
              Prefer self-serve? Start with the demo bursaries and sample applications in the sandbox and switch to
              production when you’re ready.
            </p>
          </div>
        </motion.section>
      </main>
    </>
  );
}
