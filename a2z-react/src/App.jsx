import { useEffect, useState } from 'react';
import { onAuthStateChanged } from 'firebase/auth';
import { auth } from './firebase.js';
import Home from './Home.jsx';
import AuthPage from './AuthPage.jsx';
import Profile from './Profile.jsx';

// Hash routes (#/signup) work on GitHub Pages without server rewrites
const readRoute = () => window.location.hash.replace(/^#\/?/, '');

export default function App() {
  const [route, setRoute] = useState(readRoute);
  // undefined while Firebase restores the session, null when signed out
  const [user, setUser] = useState(auth ? undefined : null);

  useEffect(() => {
    const onHashChange = () => setRoute(readRoute());
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  useEffect(() => (auth ? onAuthStateChanged(auth, setUser) : undefined), []);

  const needsLogin = route === 'profile' && user === null;

  useEffect(() => {
    if (needsLogin) window.location.replace('#/login');
  }, [needsLogin]);

  if (route === 'signup' || route === 'login') {
    return <AuthPage key={route} mode={route} user={user} />;
  }
  if (route === 'profile') {
    return user ? <Profile key={user.uid} user={user} /> : null;
  }
  return <Home user={user} />;
}
