// src/pages/LoginPage.tsx
// The page you see when you are not logged in.
// You can log in, or create a new account.

import { useState, type FormEvent } from "react";
import {
  createUserWithEmailAndPassword,
  signInWithEmailAndPassword,
} from "firebase/auth";
import { FirebaseError } from "firebase/app";
import { auth } from "../firebase";
import { FairyLights } from "../components/Decorations";
import logo from "../assets/logo.svg";
import waterIcon from "../assets/water.svg";
import moonIcon from "../assets/moon.svg";
import smileIcon from "../assets/smile.svg";
import "./LoginPage.css";

// Turn Firebase's error codes into friendly messages
function getErrorMessage(error: unknown): string {
  if (error instanceof FirebaseError) {
    switch (error.code) {
      case "auth/invalid-email":
        return "That email address does not look right.";
      case "auth/invalid-credential":
        return "Wrong email or password.";
      case "auth/email-already-in-use":
        return "There is already an account with this email.";
      case "auth/weak-password":
        return "The password needs at least 6 characters.";
    }
  }
  return "Something went wrong. Please try again.";
}

function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  // true = create a new account, false = log in
  const [isNewUser, setIsNewUser] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  // true while we wait for Firebase to answer
  const [isWaiting, setIsWaiting] = useState(false);

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault(); // stop the browser from reloading the page
    setErrorMessage("");
    setIsWaiting(true);

    try {
      if (isNewUser) {
        await createUserWithEmailAndPassword(auth, email, password);
      } else {
        await signInWithEmailAndPassword(auth, email, password);
      }
      // Nothing more to do here: App.tsx notices the login and shows the app.
    } catch (error) {
      setErrorMessage(getErrorMessage(error));
    }

    setIsWaiting(false);
  }

  // NEW: the two tabs at the top of the form
  function chooseTab(newUser: boolean) {
    setIsNewUser(newUser);
    setErrorMessage("");
  }

  let buttonText = isNewUser ? "Create account" : "Log in";
  if (isWaiting) {
    buttonText = "Please wait…";
  }

  return (
    <main className="login-page">
      {/* ---------- Left: what the app is ---------- */}
      <div className="login-intro">
        <div className="login-brand">
          <img className="login-logo" src={logo} alt="" />
          <p className="login-name">SIP &amp; SLEEP</p>
        </div>

        <h1 className="login-headline">Your day, in three small taps.</h1>

        <ul className="login-pills">
          <li>
            <span className="login-pill-icon login-pill-water">
              <img src={waterIcon} alt="" />
            </span>
            <span>
              <strong>Water</strong> · glasses on a shelf
            </span>
          </li>
          <li>
            <span className="login-pill-icon login-pill-sleep">
              <img src={moonIcon} alt="" />
            </span>
            <span>
              <strong>Sleep</strong> · hours and moons
            </span>
          </li>
          <li>
            <span className="login-pill-icon login-pill-mood">
              <img src={smileIcon} alt="" />
            </span>
            <span>
              <strong>Mood</strong> · a face and a note
            </span>
          </li>
        </ul>
      </div>

      {/* ---------- Right: the form ---------- */}
      <form className="login-card" onSubmit={handleSubmit}>
        {/* NEW: tabs instead of the "switch" button */}
        <div className="login-tabs">
          <button
            type="button"
            className={isNewUser ? "login-tab" : "login-tab selected"}
            onClick={() => chooseTab(false)}
            aria-pressed={!isNewUser}
          >
            Log in
          </button>
          <button
            type="button"
            className={isNewUser ? "login-tab selected" : "login-tab"}
            onClick={() => chooseTab(true)}
            aria-pressed={isNewUser}
          >
            Create account
          </button>
        </div>

        <p className="login-sub">
          {isNewUser
            ? "Start logging your water, sleep and mood."
            : "Log in to see your day."}
        </p>

        <div className="login-field">
          <label htmlFor="email">Email</label>
          <input
            id="email"
            className="login-input"
            type="email"
            autoComplete="email"
            placeholder="you@example.com"
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            required
          />
        </div>

        <div className="login-field">
          <label htmlFor="password">Password</label>
          <input
            id="password"
            className="login-input"
            type="password"
            autoComplete={isNewUser ? "new-password" : "current-password"}
            value={password}
            onChange={(event) => setPassword(event.target.value)}
            minLength={6}
            required
          />
          {isNewUser && (
            <span className="login-hint">At least 6 characters</span>
          )}
        </div>

        {errorMessage && (
          <p className="login-error" role="alert">
            {errorMessage}
          </p>
        )}

        <button type="submit" className="login-button" disabled={isWaiting}>
          {buttonText}
        </button>
      </form>

      {/* NEW: fairy lights along the bottom, like on the Sleep page */}
      <FairyLights />
    </main>
  );
}

export default LoginPage;
