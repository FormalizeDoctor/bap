import Link from 'next/link';
import NavBar from '../components/NavBar';
import styles from '../styles/Home.module.scss';
import data from '../datafile.json';

export async function getStaticProps() {
  const bursaries = data.bursaries || [];
  return {
    props: {
      bursaries,
    },
  };
}

export default function Bursaries({ bursaries }) {
  const amountFormatter = new Intl.NumberFormat('en-US', {
    minimumFractionDigits: 0,
    maximumFractionDigits: 0,
  });

  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <div className={styles.section__header} data-scroll-section>
          <h1 className={styles.section__title}>Open bursaries</h1>
          <p className={styles.section__lede}>
            Production-ready listing views with filters, eligibility checks, and consistent application flows.
          </p>
        </div>

        <div className={styles['feature-grid']} data-scroll-section>
          {bursaries.map((bursary) => (
            <div key={bursary.id} className={styles['feature-card']}>
              <h3 className={styles['feature-card__title']}>{bursary.title}</h3>
              <p className={styles['feature-card__body']}>{bursary.summary}</p>
              <p className={styles['feature-card__body']}>
                Amount: {amountFormatter.format(bursary.amount_cents / 100)} {bursary.currency} • Deadline:{' '}
                {bursary.deadline}
              </p>
              <p className={styles['feature-card__body']}>Tags: {bursary.tags.join(', ')}</p>
              <Link href="/auth/sign-in" className={`${styles.btn} ${styles['btn--primary']}`}>
                Apply
              </Link>
            </div>
          ))}
        </div>
      </main>
    </>
  );
}
