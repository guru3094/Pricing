export const metadata = {
  title: "Resin Frame Pricer",
  description: "Custom craft cost calculator",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body style={{ margin: 0, padding: 0 }}>{children}</body>
    </html>
  );
}
