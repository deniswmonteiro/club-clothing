import { BrowserRouter, Route, Routes } from "react-router-dom";
import HomePage from "./pages/home/HomePage";
import LoginPage from "./pages/login/LoginPage";
import SignupPage from "./pages/signup/SignupPage";
import { onAuthStateChanged } from "firebase/auth";
import { auth } from "./config/firebase.config";

function App() {
  onAuthStateChanged(auth, (user) => {
    console.log(user);
  });

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<HomePage />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/criar-conta" element={<SignupPage />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
