import { useEffect, useState } from 'react';
import { useRouter } from 'next/router';
import NavBar from '../../components/NavBar';
import { isSupabaseConfigured, supabase } from '../../lib/supabaseClient';
import styles from '../../styles/Auth.module.scss';

export default function AuthCallback() {
  const router = useRouter();
  const [message, setMessage] = useState('Finalizing sign-in...');

  useEffect(() => {
    const finish = async () => {
      if (!isSupabaseConfigured) {
        setMessage('Authentication is not configured yet.');
        return;
      }

      const { data, error } = await supabase.auth.getSession();
      if (error || !data.session) {
        setMessage('We could not complete sign-in. Please try again.');
        return;
      }

      router.replace('/');
    };

    finish();
  }, [router]);

  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <section className={styles.card}>
          <h1 className={styles.title}>Signing you in</h1>
          <p className={styles.subtitle}>{message}</p>
        </section>
      </main>
    </>
  );
}
