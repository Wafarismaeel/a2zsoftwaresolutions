import { useEffect, useState } from 'react';
import { signOut, updateProfile } from 'firebase/auth';
import { auth } from './firebase.js';
import { loadProfile, saveProfile } from './profileStore.js';
import Brand from './Brand.jsx';

export default function Profile({ user }) {
  const [form, setForm] = useState({ name: user.displayName || '', company: '', phone: '' });
  // Saving stays off until the stored profile has loaded, so it can't be blanked
  const [ready, setReady] = useState(false);
  const [saving, setSaving] = useState(false);
  const [note, setNote] = useState({ text: '', error: false });

  useEffect(() => {
    let active = true;
    loadProfile(user.uid)
      .then((saved) => {
        if (!active) return;
        if (saved) setForm({ name: saved.name, company: saved.company, phone: saved.phone });
        setReady(true);
      })
      .catch((err) => {
        console.error(err);
        if (active) setNote({ text: "Couldn't load your profile. Refresh to try again.", error: true });
      });
    return () => { active = false; };
  }, [user.uid]);

  const set = (key) => (e) => setForm({ ...form, [key]: e.target.value });

  async function handleSubmit(e) {
    e.preventDefault();
    setSaving(true);
    setNote({ text: '', error: false });
    const values = {
      name: form.name.trim(),
      company: form.company.trim(),
      phone: form.phone.trim(),
    };
    try {
      await saveProfile(user.uid, values);
      await updateProfile(user, { displayName: values.name });
      setForm(values);
      setNote({ text: 'Profile saved.', error: false });
    } catch (err) {
      console.error(err);
      setNote({ text: "Couldn't save your profile. Please try again.", error: true });
    } finally {
      setSaving(false);
    }
  }

  // App sends signed-out visitors on this page to the login screen
  const handleLogout = () => signOut(auth);

  const initial = (form.name || user.email || '?').charAt(0).toUpperCase();

  return (
    <main className="frame profile">
      <aside className="panel summary">
        <div className="avatar" aria-hidden="true">{initial}</div>
        <div className="summary-name">{form.name || 'Your name'}</div>
        <div className="summary-email">{user.email}</div>
        {form.company && <div className="badge">{form.company}</div>}
        <button type="button" className="ghost" onClick={handleLogout}>Log out</button>
      </aside>

      <div className="content">
        <Brand />
        <h2>Your profile</h2>
        <form className="fields" onSubmit={handleSubmit}>
          <label>
            Full name
            <input value={form.name} onChange={set('name')} autoComplete="name" maxLength={100} disabled={!ready} required />
          </label>
          <label>
            Company
            <input value={form.company} onChange={set('company')} autoComplete="organization" maxLength={100} disabled={!ready} />
          </label>
          <label>
            Phone
            <input type="tel" value={form.phone} onChange={set('phone')} autoComplete="tel" maxLength={30} disabled={!ready} />
          </label>
          <button type="submit" className="action" disabled={!ready || saving}>
            {saving ? 'Saving…' : 'Save profile'}
          </button>
        </form>
        <div className={`note${note.text ? ' show' : ''}${note.error ? ' error' : ''}`} role="status">
          {note.text}
        </div>
      </div>
    </main>
  );
}
