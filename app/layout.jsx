import "./globals.css";

export const metadata = { 
  title: "OceanImpact Hub | Protecting Our Oceans for Future Generations",
  description: "OceanImpact Hub is a non-profit organization dedicated to ocean conservation through collaboration, education, and advocacy. Explore projects, volunteer opportunities, and ways to support sustainable ocean health.",
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <head>
        <link href="https://fonts.googleapis.com/css2?family=Inter:wght@400;600;700&display=swap" rel="stylesheet" />
      </head>
      <body>{children}</body>
    </html>
  );
}