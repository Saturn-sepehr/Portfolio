
import ThemeToggle from "@/Components/ThemeToggle";
import "./globals.css";
import AnimManager from "@/Components/AnimManager";
import NavBar from "@/Components/NavBar";

import AnimToggle from "@/Components/AnimToggle";
import Display from "@/Components/Display";
import HamburgerToggle from "@/Components/HamburgerToggle";
import Boot from "@/Components/Boot";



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
        <div className="flex h-screen p-5 md:p-10  gap-5 ">
        <NavBar></NavBar>
        <main className="min-w-0 min-h-0 flex-1">
          <Display>
            {children}
            </Display>
            </main>
        </div>
         <ThemeToggle></ThemeToggle>
         <AnimToggle></AnimToggle>
          <HamburgerToggle></HamburgerToggle>
         <AnimManager></AnimManager>
         <Boot></Boot>
        </body>
    </html>
  );
}
