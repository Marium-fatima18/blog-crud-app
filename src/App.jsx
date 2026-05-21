// src/App.jsx
import './App.css';
import Navbar from './pages/Navbar';
import Routepages from './pages/Routepages';
import Auth from './Auth';

import { useEffect, useState } from "react";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./firebase";

function App() {

  const [user, setUser] = useState(null);

  useEffect(() => {

    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
    });

    return () => unsubscribe();

  }, []);

  return (
    <div>

      {/* Navbar only after login */}
      {user && <Navbar />}

      {/* Routes only after login */}
      {user && <Routepages />}

      {/* only visible on authentication */}
      {!user && <Auth />}

    </div>
  );
}

export default App;