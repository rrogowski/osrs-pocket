import { FirebaseError } from "firebase/app";
import { GoogleAuthProvider, signInWithPopup } from "firebase/auth";
import { auth } from "../firebase/firebase";

const signInWithGoogle = async () => {
  try {
    await signInWithPopup(auth, new GoogleAuthProvider());
  } catch (e) {
    if (e instanceof FirebaseError && e.code === "auth/popup-closed-by-user")
      return;
    alert("Sign-in failed. Please try again.");
  }
};

export const SignInPage: React.FC = () => {
  return (
    <main>
      <button type="button" onClick={signInWithGoogle}>
        Sign in with Google
      </button>
    </main>
  );
};
