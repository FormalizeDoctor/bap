import { motion, useScroll, useTransform } from 'framer-motion';
import NavBar from '../components/NavBar';
import styles from '../styles/Home.module.scss';

const features = [
  {
    title: 'Funder command center',
    body: 'Publish bursaries, manage intakes, and review applications with filters, notes, decision states, and audit trails.',
  },
  {
    title: 'Applicant workspace',
    body: 'Guided forms, document checklist, and live status so candidates always know where they stand.',
  },
  {
    title: 'Secure by design',
    body: 'Supabase auth + row-level security keep funder data private and applications scoped to their owners.',
  },
  {
    title: 'Comms & alerts',
    body: 'Email hooks and in-app notifications for deadlines, decisions, and missing docs.',
  },
  {
    title: 'Analytics-ready data',
    body: 'Structured schema and tags so you can report on reach, equity goals, and conversion over time.',
  },
  {
    title: 'Extendable workflows',
    body: 'Add scoring rubrics, multi-reviewer flows, or payment milestones without rewrites.',
  },
];

export default function Features() {
  const { scrollYProgress } = useScroll();
  const heroParallax = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const gridParallax = useTransform(scrollYProgress, [0, 1], [0, -70]);
  const workflow = [
    {
      title: 'Publish',
      body: 'Launch bursaries with eligibility rules, document requirements, and clear deadlines.',
    },
    {
      title: 'Review',
      body: 'Score and comment on applications with structured decision states and reviewer trails.',
    },
    {
      title: 'Award',
      body: 'Notify applicants, export reports, and keep stakeholders aligned with a single source of truth.',
    },
  ];

  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0.14, 0.3, 1] }}
          className={styles.hero}
          style={{ y: heroParallax }}
        >
          <span className={styles.hero__pill}>Feature tour</span>
          <h1 className={styles.hero__title}>Everything bap. needs to run bursaries</h1>
          <p className={styles.hero__copy}>
            From posting to decision, bap. keeps funders and applicants aligned with secure, guided flows.
          </p>
        </motion.div>

        <motion.section className={styles.section} style={{ y: gridParallax }}>
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>Highlights</h2>
            <p className={styles.section__lede}>Production-ready patterns you can extend safely.</p>
          </div>

          <div className={styles['feature-grid']}>
            {features.map((item, index) => (
              <motion.div
                key={item.title}
                className={styles['feature-card']}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index, duration: 0.35, ease: [0.4, 0.14, 0.3, 1] }}
              >
                <h3 className={styles['feature-card__title']}>{item.title}</h3>
                <p className={styles['feature-card__body']}>{item.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>

        <motion.section className={styles.section} style={{ y: gridParallax }}>
          <div className={styles.section__header}>
            <h2 className={styles.section__title}>Workflow overview</h2>
            <p className={styles.section__lede}>A clean path from intake to award, without spreadsheet chaos.</p>
          </div>

          <div className={styles['feature-grid']}>
            {workflow.map((item, index) => (
              <motion.div
                key={item.title}
                className={styles['feature-card']}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.08 * index, duration: 0.35, ease: [0.4, 0.14, 0.3, 1] }}
              >
                <h3 className={styles['feature-card__title']}>{item.title}</h3>
                <p className={styles['feature-card__body']}>{item.body}</p>
              </motion.div>
            ))}
          </div>
        </motion.section>
      </main>
    </>
  );
}
