import "@fontsource-variable/dm-sans/index.css";
import "@fontsource-variable/fraunces/index.css";
import "./style.css";
export const metadata = {
  title: "Altair Voltolini Neto · Software Engineer",
  description:
    "Backend & Applied AI · Smarapd, Aprende.ai, RAG & OpenClaw · Ribeirão Preto, Brazil",
};
export default function Layout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
