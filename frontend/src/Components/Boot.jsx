"use client"
import ThemeToggle from "@/Components/ThemeToggle";

import AnimManager from "@/Components/AnimManager";
import NavBar from "@/Components/NavBar";

import AnimToggle from "@/Components/AnimToggle";
import Display from "@/Components/Display";
import HamburgerToggle from "@/Components/HamburgerToggle";
import packageJson from "../../package.json";
import Settings from "./Settings";
import { useEffect } from "react";
import { playSound } from "@/lib/sound";

const version = packageJson.version;

export const metadata = {
  title: "Sepehr Keihani Nezhad (Nejad)",
  description: "Full stack developer and artist",
};

export default function Boot({ children }) {

  return (
    <div className="boot-up boot-time-2">
      <div className="min-h-full h-full w-full bg-linear-to-b from-stone-500 to-stone-600  dark:from-stone-600 dark:to-stone-700 flex flex-col">
        <div className="flex h-dvh p-5 md:p-10  gap-5 ">
        <NavBar></NavBar>
        <main className="min-w-0 min-h-0 flex-1">
          <Display>
            <div>
              <pre className="text-xs typewriter time-2 leading-relaxed whitespace-pre-wrap">
{`PORTFOLIO OS  //  PERSONAL COMPUTER
(C) 1984 PORTFOLIO SYSTEMS
ALL RIGHTS RESERVED
REV 1.0  /  8-BIT EDITION

MEMORY TEST
  0000-3FFF .... OK
  4000-7FFF .... OK
  8000-BFFF .... OK
  C000-FFFF .... OK
  65536 BYTES TOTAL

CPU 6502 ............ 1.023 MHZ
VIDEO ............... 40 X 25 / 16 COLORS
CASSETTE ............ READY
FLOPPY 5.25" ........ READY
SERIAL .............. 300 BAUD
JOYSTICK ............ READY
PRINTER ............. READY

LOADING /BOOT/VMLINUZ .... FOUND
LOAD 0000-1FFF .... OK
LOAD 2000-3FFF .... OK
CHECKSUM .......... 0x8B1C

[    0.000000] Portfolio OS v${version} (portfolio) #1
[    0.000000] Linux version 0.99-8bit (build@portfolio) #1
[    0.000000] CPU: MOS Technology 6502 @ 1.023 MHz
[    0.000000] Memory: 64K/64K available (8K kernel, 4K init)
[    0.000000] Console: colour dummy device 40x25
[    0.000113] Calibrating delay loop... 0.98 BogoMIPS
[    0.000271] clocksource: cassette: mask: 0xffff
[    0.000388] Mounting root filesystem on /dev/tape0
[    0.000502] EXT8-fs (8-bit) mounted read-only
[    0.000684] 8-bit console: 16 colours, 4-bit palette
[    0.000811] serial0: 300 baud, 8N1, no flow control
[    0.000944] floppy0: 5.25", 160K, 40 tracks
[    0.001077] cassette0: tape head aligned
[  OK  ] Mounted dev-cassette.mount
[  OK  ] Mounted dev-floppy.mount
[  OK  ] Mounted dev-hugepages.mount
[  OK  ] Started 8-bit-console.service
[  OK  ] Started tape-drive.service
[  OK  ] Started floppy-drive.service
[  OK  ] Started serial-port.service
[  OK  ] Started keyboard.service
[  OK  ] Started joystick.service
[  OK  ] Started printer.service
[  OK  ] Started cron.service - 8-bit Timer Daemon
[  OK  ] Started portfolio.service - Portfolio Web Server
[  OK  ] Reached target basic.target
[  OK  ] Reached target multi-user.target
[  OK  ] Reached target graphical.target

PORTFOLIO OS v${version}
SYSTEM READY.`}
              </pre>
            </div>
            </Display>
            </main>
        </div>
         <ThemeToggle></ThemeToggle>
         <AnimToggle></AnimToggle>
          <HamburgerToggle></HamburgerToggle>
          <Settings></Settings>
         <AnimManager insideBoot></AnimManager>
      </div>
    </div>
  );
}