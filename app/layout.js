import "./globals.css";
import { Inter, EB_Garamond } from "next/font/google";
import Header from "./components/Header";
import Footer from "./components/Footer";
import Banner from "./components/Banner";
import Sidebar from "./components/Sidebar";
import News from "./components/News";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
});

const garamond = EB_Garamond({
  subsets: ["latin"],
  variable: "--font-garamond",
});

export const metadata = {
  title: "Rhimjim",
  description: "Academic Portfolio",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en" className={`${inter.variable} ${garamond.variable}`}>
      <body>
        <Header />

        <Banner />

        <main className="container two-column">
          <Sidebar />

          <section className="content">{children}</section>
        </main>

        <Footer />
      </body>
    </html>
  );
}
