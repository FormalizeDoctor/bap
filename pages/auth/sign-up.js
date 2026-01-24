import Link from 'next/link';
import { useState } from 'react';
import { Chrome, Facebook, LayoutGrid } from 'lucide-react';
import NavBar from '../../components/NavBar';
import { isSupabaseConfigured, supabase } from '../../lib/supabaseClient';
import styles from '../../styles/Auth.module.scss';

export default function SignUp() {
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
            <h1 className={styles.title}>Create your bap. account</h1>
            <p className={styles.subtitle}>Set up your profile to manage or apply for bursaries.</p>
          </div>

          <form className={styles.form}>
            <div className={styles.field}>
              <label className={styles.label} htmlFor="fullName">
                Full name
              </label>
              <input className={styles.input} id="fullName" name="fullName" type="text" autoComplete="name" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="email">
                Email address
              </label>
              <input className={styles.input} id="email" name="email" type="email" autoComplete="email" required />
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="role">
                Account type
              </label>
              <select className={styles.input} id="role" name="role" defaultValue="applicant">
                <option value="applicant">Applicant</option>
                <option value="funder">Funder</option>
              </select>
            </div>

            <div className={styles.field}>
              <label className={styles.label} htmlFor="password">
                Password
              </label>
              <input className={styles.input} id="password" name="password" type="password" autoComplete="new-password" required />
            </div>

            <div className={styles.actions}>
              <button type="submit" className={`${styles.btn} ${styles.btnPrimary}`}>
                Create account
              </button>
              <button type="button" className={`${styles.btn} ${styles.btnGhost}`}>
                Continue with SSO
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
            Already have an account?{' '}
            <Link href="/auth/sign-in" className={styles.link}>
              Sign in
            </Link>
          </p>
        </section>
      </main>
    </>
  );
}
