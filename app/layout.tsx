import "./globals.css";

export const metadata = {
  title: "CIN Checker | CIN & LLPIN Validator",
  description:
    "Check Indian CIN and LLPIN formats and decode company details locally in your browser.",
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
