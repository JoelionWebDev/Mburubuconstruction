import "./globals.css";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import ChatWidget from "./components/ChatWidget";

export const metadata = {
  title: "Mburubu Construction — Best in the East | Building Nigeria's Future",
  description:
    "Mburubu Construction is a premier construction company based in Enugu, Nigeria. Specializing in building construction, renovations, project management, architectural design, road construction, and machinery hiring. Over 500 projects completed, 15+ years of experience, 100% client satisfaction.",
  keywords:
    "construction company Nigeria, Mburubu Construction, building construction Enugu, renovation services, project management, architectural design, road construction, machinery hiring, best construction company Enugu",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="dark">
      <body className="antialiased">
        <Navbar />
        <main>{children}</main>
        <Footer />
        <ChatWidget />
      </body>
    </html>
  );
}