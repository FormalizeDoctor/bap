import { motion } from 'framer-motion';
import FeatureList from '../components/FeatureList';
import NavBar from '../components/NavBar';
import ShowcaseCarousel from '../components/ShowcaseCarousel';
import { smoothTransition } from '../lib/motion';
import styles from '../styles/Home.module.scss';

const features = [
  {
    title: 'Funder command center',
    body: 'Publish, manage, and decide from one hub.',
  },
  {
    title: 'Applicant workspace',
    body: 'Guided steps, checklists, live status.',
  },
  {
    title: 'Secure by design',
    body: 'OAuth and scoped access by role.',
  },
  {
    title: 'Comms & alerts',
    body: 'Alerts for deadlines and missing docs.',
  },
  {
    title: 'Analytics-ready data',
    body: 'Tags and structure for reporting.',
  },
  {
    title: 'Extendable workflows',
    body: 'Add rubrics and reviewer flows without rewrites.',
  },
];

const highlightSlides = [
  {
    id: 'command-center',
    eyebrow: 'Dashboards',
    title: 'Funder command center',
    body: 'Publish, track, and decide in one workspace.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop',
    },
  },
  {
    id: 'workspace',
    eyebrow: 'Applicant UX',
    title: 'Guided applicant workspace',
    body: 'Clear steps and live status keep applicants on track.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop',
    },
  },
  {
    id: 'security',
    eyebrow: 'Security',
    title: 'Secure by design',
    body: 'OAuth sign-in with scoped access.',
    media: {
      type: 'video',
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?q=80&w=1600&auto=format&fit=crop',
    },
  },
];

const workflow = [
  {
    title: 'Publish',
    body: 'Eligibility, requirements, and clear deadlines.',
  },
  {
    title: 'Review',
    body: 'Score, comment, and keep reviewer trails.',
  },
  {
    title: 'Award',
    body: 'Notify applicants and export outcomes.',
  },
];

const workflowSlides = [
  {
    id: 'publish',
    eyebrow: 'Step 01',
    title: 'Publish with confidence',
    body: 'Rules, checklists, and windows in one place.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop',
    },
  },
  {
    id: 'review',
    eyebrow: 'Step 02',
    title: 'Review together',
    body: 'Structured scoring and shared decision history.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop',
    },
  },
  {
    id: 'award',
    eyebrow: 'Step 03',
    title: 'Award and report',
    body: 'Notify, export, and keep teams aligned.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop',
    },
  },
];

export default function Features() {
  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <motion.div
          data-scroll-section
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          transition={smoothTransition}
          className={styles.hero}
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

        <section className={styles.section} data-scroll-section>
          <div className={styles.section__content}>
            <div className={styles.section__header}>
              <h2 className={styles.section__title}>Highlights</h2>
              <p className={styles.section__lede}>Production-ready patterns you can extend safely.</p>
            </div>

            <FeatureList items={features} />
          </div>

          <div className={styles.section__showcase}>
            <ShowcaseCarousel slides={highlightSlides} />
          </div>
        </section>

        <section className={`${styles.section} ${styles['section--reverse']}`} data-scroll-section>
          <div className={styles.section__content}>
            <div className={styles.section__header}>
              <h2 className={styles.section__title}>Workflow overview</h2>
              <p className={styles.section__lede}>A clean path from intake to award, without spreadsheet chaos.</p>
            </div>

            <FeatureList items={workflow} showIndex />
          </div>

          <div className={styles.section__showcase}>
            <ShowcaseCarousel slides={workflowSlides} interval={7000} />
          </div>
        </section>
      </main>
    </>
  );
}
