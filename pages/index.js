import Link from 'next/link';
import { motion } from 'framer-motion';
import FeatureList from '../components/FeatureList';
import NavBar from '../components/NavBar';
import ShowcaseCarousel from '../components/ShowcaseCarousel';
import { smoothTransition } from '../lib/motion';
import styles from '../styles/Home.module.scss';

const features = [
  {
    title: 'Role-aware dashboards',
    body: 'Funder and applicant workspaces stay in sync.',
  },
  {
    title: 'Secure by design',
    body: 'OAuth + row-level security keep data scoped.',
  },
  {
    title: 'Document workflow',
    body: 'Upload, verify, decide with clean trails.',
  },
  {
    title: 'Signals & notifications',
    body: 'Status and deadline alerts in real time.',
  },
];

const operationsSlides = [
  {
    id: 'intake',
    eyebrow: 'Intake',
    title: 'Intake that scales',
    body: 'Eligibility, documents, and deadlines in one flow.',
    media: {
      type: 'video',
      src: 'https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4',
      poster: 'https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1600&auto=format&fit=crop',
    },
  },
  {
    id: 'review',
    eyebrow: 'Review',
    title: 'Decision-ready review',
    body: 'Score, comment, and shortlist with audit trails.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1516321318423-f06f85e504b3?q=80&w=1600&auto=format&fit=crop',
    },
  },
  {
    id: 'signals',
    eyebrow: 'Signals',
    title: 'Status you can trust',
    body: 'Live updates and next-step prompts.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1522202176988-66273c2fd55f?q=80&w=1600&auto=format&fit=crop',
    },
  },
];

const supportNotes = [
  {
    title: 'Onboarding partners',
    body: 'We model eligibility, scoring, and review roles.',
  },
  {
    title: 'Self-serve sandbox',
    body: 'Start with demos, move to production when ready.',
  },
];

const supportSlides = [
  {
    id: 'onboarding',
    eyebrow: 'Onboarding',
    title: 'Launch-ready in days',
    body: 'Templates for requirements, docs, and reviews.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1521791136064-7986c2920216?q=80&w=1600&auto=format&fit=crop',
    },
  },
  {
    id: 'governance',
    eyebrow: 'Governance',
    title: 'Compliance-friendly ops',
    body: 'Audit trails and clean exports for reporting.',
    media: {
      type: 'image',
      src: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=1600&auto=format&fit=crop',
    },
  },
];

export default function Home() {
  return (
    <>
      <NavBar />

      <main id="top" className={styles.page}>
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
              poster="https://images.unsplash.com/photo-1529070538774-1843cb3265df?q=80&w=1600&auto=format&fit=crop"
            >
              <source src="https://interactive-examples.mdn.mozilla.net/media/cc0-videos/flower.mp4" type="video/mp4" />
            </video>
            <div className={styles.hero__overlay} />
          </div>

          <div className={styles.hero__content}>
            <span className={styles.hero__pill}>
              <span className={styles.hero__pillBrand}>
                <span className={styles.hero__pillBrandText}>bap</span>
                <span className={styles.hero__pillBrandDot}>.</span>
              </span>
              <span className={styles.hero__pillText}>bursary application platform</span>
            </span>
            <h1 className={styles.hero__title}>Operational tooling for modern bursary programs</h1>
            <p className={styles.hero__copy}>
              Publish, review, and award bursaries in one calm workspace.
            </p>

            <div className={styles.hero__actions}>
              <Link href="/bursaries" className={`${styles.btn} ${styles['btn--primary']}`}>
                Browse bursaries
              </Link>
              <Link href="/features" className={`${styles.btn} ${styles['btn--ghost']}`}>
                See how it works
              </Link>
            </div>
          </div>
        </motion.div>

        <section className={styles.section} data-scroll-section>
          <div className={styles.section__content}>
            <div className={styles.section__header}>
              <h2 className={styles.section__title}>Built for bursary operations</h2>
              <p className={styles.section__lede}>Governed data, role-aware workflows, and calm UI built for production.</p>
            </div>

            <FeatureList items={features} />
          </div>

          <div className={styles.section__showcase}>
            <ShowcaseCarousel slides={operationsSlides} />
          </div>
        </section>

        <section className={`${styles.section} ${styles['section--reverse']}`} data-scroll-section>
          <div className={styles.section__content}>
            <div className={styles.section__header}>
              <h2 className={styles.section__title}>Need onboarding help?</h2>
              <p className={styles.section__lede}>We help teams launch quickly and stay compliant.</p>
            </div>

            <FeatureList items={supportNotes} />
          </div>

          <div className={styles.section__showcase}>
            <ShowcaseCarousel slides={supportSlides} interval={7200} />
          </div>
        </section>
      </main>
    </>
  );
}
