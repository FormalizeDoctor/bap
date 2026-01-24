import FeatureList from '../components/FeatureList';
import NavBar from '../components/NavBar';
import styles from '../styles/Home.module.scss';

const contactNotes = [
  {
    title: 'Funders',
    body: "We'll help you model eligibility, scoring, and reviewer permissions for your governance needs.",
  },
  {
    title: 'Applicants',
    body: "We can import drafts and documents so candidates pick up exactly where they left off.",
  },
];

export default function Contact() {
  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <section className={`${styles.section} ${styles['section--single']}`} data-scroll-section>
          <div className={styles.section__header}>
            <h1 className={styles.section__title}>Talk to the bap. team</h1>
            <p className={styles.section__lede}>Onboard your funders, migrate applicants, and stay compliant.</p>
          </div>

          <FeatureList items={contactNotes} className={styles['feature-list--compact']} />
          <p className={styles.section__lede}>
            Prefer async? Send us a note at hello@bap.app and we'll reply with access details and next steps.
          </p>
        </section>
      </main>
    </>
  );
}

