
import "./globals.css";



export const metadata = {
  title: "Sepehr Keihani Nezhad (Nejad)",
  description: "Full stack developer and artist",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
    >
      <body className="min-h-full bg-slate-500 dark:bg-stone-700 flex flex-col">{children}</body>
    </html>
  );
}
