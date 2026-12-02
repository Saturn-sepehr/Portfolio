
import ThemeToggle from "@/Components/ThemeToggle";
import "./globals.css";
import AnimManager from "@/Components/AnimManager";
import NavBar from "@/Components/NavBar";
import Logo from "@/Components/Logo";
import AnimToggle from "@/Components/AnimToggle";
import Display from "@/Components/Display";



export const metadata = {
  title: "Sepehr Keihani Nezhad (Nejad)",
  description: "Full stack developer and artist",
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className="h-full antialiased"
      data-mode=""
      data-theme="purple"
    >

      <body className="min-h-full bg-stone-500 dark:bg-stone-700 flex flex-col">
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
         <Logo></Logo>
         <AnimManager></AnimManager>
        </body>
    </html>
  );
}
