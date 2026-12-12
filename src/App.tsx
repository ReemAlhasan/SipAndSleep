import "./App.css";
import { useEffect, useState } from "react";
import { Routes, Route } from "react-router";
import { onAuthStateChanged, type User } from "firebase/auth";
import { auth } from "./firebase";

import Navbar from "./Navbar.tsx";
import HomePage from "./pages/HomePage.tsx";
import TodayPage from "./pages/TodayPage.tsx";
import HistoryPage from "./pages/HistoryPage.tsx";
import MoodPage from "./pages/MoodPage.tsx";
import SleepPage from "./pages/SleepPage.tsx";
import WaterPage from "./pages/WaterPage.tsx";
import LoginPage from "./pages/LoginPage.tsx";

function App() {
  const [user, setUser] = useState<User | null>(null); // null = nobody
  const [loading, setLoading] = useState(true); // checking if still logged in

  useEffect(() => {
    // Firebase calls this every time someone logs in or out
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      setUser(currentUser);
      setLoading(false);
    });
    // Stop listening when the app closes
    return unsubscribe;
  }, []);

  if (loading) {
    return <p>Loading…</p>;
  }

  if (user === null) {
    return <LoginPage />;
  }

  return (
    <>
      <Navbar />

      <main>
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/water" element={<WaterPage />} />
          <Route path="/sleep" element={<SleepPage />} />
          <Route path="/mood" element={<MoodPage />} />
          <Route path="/today" element={<TodayPage />} />
          <Route path="/history" element={<HistoryPage />} />
        </Routes>
      </main>
    </>
  );
}

export default App;
