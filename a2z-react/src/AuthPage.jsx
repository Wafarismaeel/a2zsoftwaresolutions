import { useEffect, useRef, useState } from 'react';
import {
  createUserWithEmailAndPassword,
  sendPasswordResetEmail,
  signInWithEmailAndPassword,
  updateProfile,
} from 'firebase/auth';
import { auth } from './firebase.js';
import { saveProfile } from './profileStore.js';
import Brand from './Brand.jsx';

const errors = {
  'auth/email-already-in-use': 'That email already has an account. Try logging in.',
  'auth/invalid-credential': 'Email or password is incorrect.',
  'auth/invalid-email': 'Enter a valid email address.',
  'auth/weak-password': 'Use a password with at least 6 characters.',
  'auth/too-many-requests': 'Too many attempts. Please wait and try again.',
  'auth/operation-not-allowed': "Email sign-in isn't switched on yet.",
};

const messageFor = (err) => errors[err.code] || 'Something went wrong. Please try again.';

export default function AuthPage({ mode, user }) {
  const isSignup = mode === 'signup';
  const [form, setForm] = useState({ name: '', email: '', password: '' });
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState({ text: '', error: false });
  const submitting = useRef(false);

  // Someone already signed in has no need for this page
  useEffect(() => {
    if (user && !submitting.current) window.location.replace('#/profile');
  }, [user]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });
  const fail = (text) => setNote({ text, error: true });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!auth) return fail("Accounts aren't connected yet.");

    submitting.current = true;
    setSending(true);
    setNote({ text: '', error: false });
    const email = form.email.trim();

    try {
      if (isSignup) {
        const { user: created } = await createUserWithEmailAndPassword(auth, email, form.password);
        const name = form.name.trim();
        // The account exists from here on, so a failed save must not block the user
        try {
          await updateProfile(created, { displayName: name });
          await saveProfile(created.uid, { name, company: '', phone: '' });
        } catch (err) {
          console.error(err);
        }
      } else {
        await signInWithEmailAndPassword(auth, email, form.password);
      }
      window.location.replace('#/profile');
    } catch (err) {
      console.error(err);
      submitting.current = false;
      setSending(false);
      fail(messageFor(err));
    }
  }

  async function handleReset() {
    if (!auth) return fail("Accounts aren't connected yet.");
    const email = form.email.trim();
    if (!email) return fail('Enter your email above first.');
    try {
      await sendPasswordResetEmail(auth, email);
      setNote({ text: 'If that email has an account, a reset link is on its way.', error: false });
    } catch (err) {
      console.error(err);
      fail(messageFor(err));
    }
  }

  return (
    <main className="frame narrow">
      <div className="content">
        <Brand />
        <h2>{isSignup ? 'Create your account' : 'Welcome back'}</h2>
        <form className="fields" onSubmit={handleSubmit}>
          {isSignup && (
            <label>
              Full name
              <input value={form.name} onChange={set('name')} autoComplete="name" maxLength={100} required />
            </label>
          )}
          <label>
            Email
            <input type="email" value={form.email} onChange={set('email')} autoComplete="email" required />
          </label>
          <label>
            Password
            <input
              type="password"
              value={form.password}
              onChange={set('password')}
              autoComplete={isSignup ? 'new-password' : 'current-password'}
              minLength={isSignup ? 6 : undefined}
              required
            />
          </label>
          <button type="submit" className="action" disabled={sending}>
            {sending ? 'Please wait…' : isSignup ? 'Sign up' : 'Log in'}
          </button>
        </form>
        <div className={`note${note.text ? ' show' : ''}${note.error ? ' error' : ''}`} role="status">
          {note.text}
        </div>
        <div className="switch">
          {isSignup ? (
            <span>Already have an account? <a href="#/login">Log in</a></span>
          ) : (
            <>
              <span>New here? <a href="#/signup">Sign up</a></span>
              <button type="button" className="link" onClick={handleReset}>Forgot password?</button>
            </>
          )}
        </div>
      </div>
    </main>
  );
}
