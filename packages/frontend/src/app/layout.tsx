import "./globals.css";

export const metadata = {
  title: "Lumina Yield | Soroban Vaults",
  description: "Auto-compounding yield vaults for the Stellar ecosystem.",
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="en">
      <body className="min-h-screen flex flex-col items-center justify-center p-4">
        {children}
      </body>
    </html>
  );
}