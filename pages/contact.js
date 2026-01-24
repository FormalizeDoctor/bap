import NavBar from '../components/NavBar';
import styles from '../styles/Home.module.scss';

export default function Contact() {
  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <section className={styles.section}>
          <div className={styles.section__header}>
            <h1 className={styles.section__title}>Talk to the bap. team</h1>
            <p className={styles.section__lede}>Onboard your funders, migrate applicants, and stay compliant.</p>
          </div>

          <div className={`${styles['contact-card']} ${styles.contact}`}>
            <p className={styles.contact__note}>
              Funders: we’ll help you model eligibility, scoring, and reviewer permissions. Applicants: we can import
              drafts and documents so you pick up where you left off.
            </p>
            <p className={styles.contact__note}>
              Prefer async? Send us a note at hello@bap.app and we’ll reply with access details and next steps.
            </p>
          </div>
        </section>
      </main>
    </>
  );
}
