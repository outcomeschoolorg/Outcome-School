import { Link } from "react-router-dom";
import Footer from "../Component/Footer";
import NavBar from "../Component/NavBar";

const NotFound = () => (
  <>
    <NavBar />
    <main className="px-6 pb-24 pt-[10em] text-center">
      <h1 className="text-3xl font-bold">Page not found</h1>
      <p className="mt-3">The page you are looking for doesn't exist or has moved.</p>
      <Link to="/" className="mt-6 inline-block font-semibold underline">
        Back to the homepage
      </Link>
    </main>
    <Footer />
  </>
);

export default NotFound;
