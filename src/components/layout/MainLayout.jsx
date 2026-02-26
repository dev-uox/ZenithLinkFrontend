import Navbar from "../common/Navbar";
import Footer from "../common/Footer";

export default function MainLayout({ children }) {
  return (
    <div className="min-h-screen flex flex-col bg-white text-gray-900">
      {/* Global Navbar */}
      <Navbar />

      {/* Page Content */}
      <main className="flex-1 overflow-x-hidden">
        {children}
      </main>

      {/* Global Footer */}
      <Footer />
    </div>
  );
}
