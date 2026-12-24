import "./globals.css";

export const metadata = { title: "DEX by Colakin", description: "DeX is a single agentic platform for the full software development lifecycle." };

export default function RootLayout({ children }) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className="bg-[#07070d] text-slate-200 antialiased">{children}</body>
    </html>
  );
}
