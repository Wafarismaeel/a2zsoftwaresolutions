import { useState } from 'react';
import { doc, serverTimestamp, setDoc } from 'firebase/firestore';
import { db } from './firebase.js';

export default function NotifyForm() {
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [note, setNote] = useState({ text: '', error: false });

  async function handleSubmit(e) {
    e.preventDefault();
    if (!db) {
      setNote({ text: "Signup isn't connected yet.", error: true });
      return;
    }

    setSending(true);
    setNote({ text: '', error: false });
    const address = email.trim().toLowerCase();

    try {
      // The email is the document ID, so it can only be saved once
      await setDoc(doc(db, 'waitlist', address), {
        email: address,
        createdAt: serverTimestamp(),
      });
      setNote({ text: "Thanks — we'll be in touch when we go live.", error: false });
      setEmail('');
    } catch (err) {
      console.error(err);
      const text =
        err.code === 'permission-denied'
          ? "We couldn't add that email. It may already be on the list."
          : 'Something went wrong. Please try again.';
      setNote({ text, error: true });
    } finally {
      setSending(false);
    }
  }

  return (
    <>
      <form className="notify" onSubmit={handleSubmit}>
        <input
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          placeholder="your@email.com"
          aria-label="Email address"
          required
        />
        <button type="submit" disabled={sending}>
          {sending ? 'Sending…' : 'Notify me'}
        </button>
      </form>
      <div
        className={`note${note.text ? ' show' : ''}${note.error ? ' error' : ''}`}
        role="status"
      >
        {note.text}
      </div>
    </>
  );
}
