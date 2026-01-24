import Link from 'next/link';
import { useState } from 'react';
import { Chrome, Facebook, LayoutGrid } from 'lucide-react';
import NavBar from '../../components/NavBar';
import { isSupabaseConfigured, supabase } from '../../lib/supabaseClient';
import styles from '../../styles/Auth.module.scss';

export default function SignIn() {
  const [error, setError] = useState('');

  const handleOAuth = async (provider) => {
    setError('');
    if (!isSupabaseConfigured) {
      setError('Authentication is not configured yet. Add Supabase env vars to enable OAuth.');
      return;
    }

    const { error: signInError } = await supabase.auth.signInWithOAuth({
      provider,
      options: {
        redirectTo: `${window.location.origin}/auth/callback`,
      },
    });

    if (signInError) {
      setError(signInError.message);
    }
  };

  return (
    <>
      <NavBar />
      <main className={styles.page}>
        <section className={styles.card}>
          <div>
            <h1 className={styles.title}>Welcome back</h1>
            <p className={styles.subtitle}>Sign in to access your bursary workspace.</p>
          </div>

          <form className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                Email address
              </label>
              <input className={styles.input} id="email" name="email" type="email" autoComplete="email" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Password
              </label>
              <input
                className={styles.input}
                id="password"
                name="password"
                type="password"
                autoComplete="current-password"
                required
              />
            </div>

            <div className={styles.actions}>
              <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                Sign in
              </button>
              <button type="button" className={`${styles.btn} ${styles.btnGhost}`}>
                Use magic link
              </button>
            </div>
          </form>

          <div className={styles.divider}>Or</div>

          <div className={styles.oauth}>
            <span className={styles.oauthBadge}>Single sign-on</span>
            <button type="button" className={styles.oauthButton} onClick={() => handleOAuth('google')}>
              <Chrome size={18} />
              Continue with Google
            </button>
            <button type="button" className={styles.oauthButton} onClick={() => handleOAuth('azure')}>
              <LayoutGrid size={18} />
              Continue with Microsoft
            </button>
            <button type="button" className={styles.oauthButton} onClick={() => handleOAuth('facebook')}>
              <Facebook size={18} />
              Continue with Facebook
            </button>
          </div>

          {error ? <p className={styles.helper}>{error}</p> : null}

          <p className={styles.helper}>
            New to bap.?{' '}
            <Link href="/auth/sign-up" className={styles.link}>
              Create an account
            </Link>
          </p>
        </section>
      </main>
    </>
  );
}
