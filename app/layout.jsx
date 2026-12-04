import "./globals.css";
import SiteHeader from "../components/SiteHeader";
import SiteFooter from "../components/SiteFooter";

export const metadata = {
  title: {
    default: "Gerald Hero C. Hug | Professional Portfolio",
    template: "%s | Gerald Hero C. Hug",
  },
  description:
    "The professional portfolio and resume of Gerald Hero C. Hug — customer service, quality control, team leadership, and a growing interest in web development.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className="min-h-screen bg-[#F7F2EB] font-sans text-[#283126] antialiased">
        <SiteHeader />
        <main>{children}</main>
        <SiteFooter />
      </body>
    </html>
  );
}
