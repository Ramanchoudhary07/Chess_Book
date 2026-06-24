import Layout from "./components/layout/Layout";
import BookOpenings from "./pages/BookOpenings";
import Home from "./pages/Home";
import { Route, Routes } from "react-router-dom";
import LoginPage from "./pages/LoginPage";
import SignupPage from "./pages/SignupPage";
import AnalyzePage from "./pages/AnalyzePage";

function App() {
  return (
    <Layout>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/book-openings" element={<BookOpenings />} />
        <Route path="/login" element={<LoginPage />} />
        <Route path="/sign-up" element={<SignupPage />} />
        <Route path="/analysis" element={<AnalyzePage />} />
      </Routes>
    </Layout>
  );
}

export default App;
