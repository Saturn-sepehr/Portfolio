
import ThemeToggle from "@/Components/ThemeToggle";
import AnimManager from "@/Components/AnimManager";
import NavBar from "@/Components/NavBar";

import AnimToggle from "@/Components/AnimToggle";
import Display from "@/Components/Display";
import HamburgerToggle from "@/Components/HamburgerToggle";
import Settings from "@/Components/Settings";
import Boot from "@/Components/Boot";

export default function SiteLayout({ children , HasBoot = false}) {
  return (
    <>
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
      <Settings></Settings>
      <AnimManager></AnimManager>
      {HasBoot && <Boot></Boot>}
    </>
  );
}
