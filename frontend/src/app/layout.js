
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
      data-mode="dark"
      data-theme=""
    >

      <body className="min-h-full bg-linear-to-b from-stone-500 to-stone-600  dark:from-stone-600 dark:to-stone-700 flex flex-col">
        {children}
      </body>
    </html>
  );
}
