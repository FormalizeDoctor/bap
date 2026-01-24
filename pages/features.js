import { useRef } from 'react';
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
  const heroRef = useRef(null);
  const highlightsRef = useRef(null);
  const workflowRef = useRef(null);

  const { scrollYProgress: heroProgress } = useScroll({
    target: heroRef,
    offset: ['start end', 'end start'],
  });
  const { scrollYProgress: highlightsProgress } = useScroll({
    target: highlightsRef,
    offset: ['start end', 'end start'],
  });
  const { scrollYProgress: workflowProgress } = useScroll({
    target: workflowRef,
    offset: ['start end', 'end start'],
  });

  const heroParallax = useTransform(heroProgress, [0, 1], [0, -150]);
  const highlightsParallax = useTransform(highlightsProgress, [0, 1], [0, -120]);
  const highlightsMediaParallax = useTransform(highlightsProgress, [0, 1], [0, -210]);
  const workflowParallax = useTransform(workflowProgress, [0, 1], [0, -120]);
  const workflowMediaParallax = useTransform(workflowProgress, [0, 1], [0, -210]);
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
          ref={heroRef}
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.45, ease: [0.4, 0.14, 0.3, 1] }}
          className={styles.hero}
          style={{ y: heroParallax }}
        >
          <div className={styles.hero__media} aria-hidden="true">
            <video
              className={styles.hero__video}
              autoPlay
              muted
              loop
              playsInline
              poster="https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop"
            >
              <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
            </video>
            <div className={styles.hero__overlay} />
          </div>

          <div className={styles.hero__content}>
            <span className={styles.hero__pill}>Feature tour</span>
            <h1 className={styles.hero__title}>Everything bap. needs to run bursaries</h1>
            <p className={styles.hero__copy}>
              From posting to decision, bap. keeps funders and applicants aligned with secure, guided flows.
            </p>
          </div>
        </motion.div>

        <motion.section ref={highlightsRef} className={styles.section} style={{ y: highlightsParallax }}>
          <motion.div className={styles.section__media} style={{ y: highlightsMediaParallax }} aria-hidden="true">
            <img
              className={styles.section__image}
              src="https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop"
              alt=""
            />
            <div className={styles.section__overlay} />
          </motion.div>

          <div className={styles.section__content}>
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
          </div>
        </motion.section>

        <motion.section ref={workflowRef} className={styles.section} style={{ y: workflowParallax }}>
          <motion.div className={styles.section__media} style={{ y: workflowMediaParallax }} aria-hidden="true">
            <img
              className={styles.section__image}
              src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop"
              alt=""
            />
            <div className={styles.section__overlay} />
          </motion.div>

          <div className={styles.section__content}>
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
          </div>
        </motion.section>
      </main>
    </>
  );
}
