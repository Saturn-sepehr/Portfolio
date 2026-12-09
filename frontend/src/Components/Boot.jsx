
import ThemeToggle from "@/Components/ThemeToggle";

import AnimManager from "@/Components/AnimManager";
import NavBar from "@/Components/NavBar";

import AnimToggle from "@/Components/AnimToggle";
import Display from "@/Components/Display";
import HamburgerToggle from "@/Components/HamburgerToggle";
import packageJson from "../../package.json";
import Settings from "./Settings";

const version = packageJson.version;

export const metadata = {
  title: "Sepehr Keihani Nezhad (Nejad)",
  description: "Full stack developer and artist",
};

export default function Boot({ children }) {
  return (
    <div className="boot-up boot-time-2">
      <div className="min-h-full h-full w-full bg-linear-to-b from-stone-500 to-stone-600  dark:from-stone-600 dark:to-stone-700 flex flex-col">
        <div className="flex h-screen p-5 md:p-10  gap-5 ">
        <NavBar></NavBar>
        <main className="min-w-0 min-h-0 flex-1">
          <Display>
            <div>
              <pre className="text-xs typewriter time-3 leading-relaxed whitespace-pre-wrap">
{`[    0.000000] Portfolio OS v${version} (keihani) #1 SMP PREEMPT_DYNAMIC
[    0.000000] Linux version 6.8.0-portfolio (sepehr@keihani) (gcc 13.2.0) #1 SMP PREEMPT_DYNAMIC Tue Dec 8 12:00:00 UTC 2026
[    0.000000] Command line: BOOT_IMAGE=/boot/vmlinuz-6.8.0-portfolio root=UUID=8f3c2a1e-6b7d-4c2a-9e1f-3d5a7b9c0e2f ro quiet splash
[    0.000000] KERNEL supported cpus:
[    0.000000]   Intel GenuineIntel
[    0.000000]   AMD AuthenticAMD
[    0.000000]   Hygon HygonGenuine
[    0.000000]   Centaur CentaurHauls
[    0.000000] x86/split lock detection: #AC: crashing the kernel on kernel split_locks and warning on user-space split_locks
[    0.000000] BIOS-provided physical RAM map:
[    0.000000] BIOS-e820: [mem 0x0000000000000000-0x000000000009fbff] usable
[    0.000000] BIOS-e820: [mem 0x000000000009fc00-0x000000000009ffff] reserved
[    0.000000] BIOS-e820: [mem 0x00000000000f0000-0x00000000000fffff] reserved
[    0.000000] BIOS-e820: [mem 0x0000000000100000-0x00000000bffdbfff] usable
[    0.000000] BIOS-e820: [mem 0x00000000bffdc000-0x00000000bfffffff] reserved
[    0.000000] NX (Execute Disable) protection: active
[    0.000000] SMBIOS 3.3.0 present.
[    0.000000] DMI: System manufacturer System Product Name/PRIME B550M-A, BIOS 2803 04/28/2023
[    0.000000] tsc: Fast TSC calibration using PIT
[    0.000000] tsc: Detected 3600.000 MHz processor
[    0.000000] last_pfn = 0xbffdb max_arch_pfn = 0x400000000
[    0.000000] x86/PAT: Configuration [0-7]: WB WC UC- UC WB WP UC- UC
[    0.000000] Memory: 16123456K/16777216K available (16384K kernel code, 2345K rwdata, 9876K rodata, 4096K init, 3456K bss, 654321K reserved, 0K cma-reserved)
[    0.000000] SLUB: HWalign=64, Order=0-3, MinObjects=0, CPUs=12, Nodes=1
[    0.000000] rcu: Preemptible hierarchical RCU implementation.
[    0.000000] rcu: RCU calculated value of scheduler-enlistment delay is 10 jiffies.
[    0.000000] NR_IRQS: 4352, nr_irqs: 1216, preallocated irqs: 16
[    0.000000] clocksource: refined-jiffies: mask: 0xffffffff max_cycles: 0xffffffff, max_idle_ns: 19112604462750000 ns
[    0.000000] Console: colour dummy device 80x25
[    0.000000] printk: console [tty0] enabled
[    0.000000] ACPI: Core revision 20230628
[    0.000000] ACPI: setting ELCR to 0200 (from 0e00)
[    0.000000] PM: RTC time: 2026-12-08T12:00:00, date: 2026-12-08
[    0.000000] Freeing unused kernel image (initmem) memory: 4096K
[    0.000000] Run /init as init process
[    0.000000] systemd[1]: systemd 255.4-1portfolio running in system mode (+PAM +AUDIT +SELINUX +APPARMOR +IMA +SMACK +SECCOMP +GCRYPT +GNUTLS +OPENSSL +ACL +BLKID +CURL +ELFUTILS +FIDO2 +IDN2 +IPTC +KMOD +LIBCRYPTSETUP +LIBFDISK +PCRE2 +PWQUALITY +P11KIT +QRENCODE +TPM2 +BZIP2 +LZ4 +XZ +ZLIB +ZSTD +BPF_FRAMEWORK -XKBCOMMON +UTMP +SYSVINIT default-hierarchy=unified)
[    0.000000] systemd[1]: Detected architecture x86-64.
[    0.000000] systemd[1]: Hostname set to <keihani>.
[    0.000000] systemd[1]: Queued start job for default target graphical.target.
[  OK  ] Created slice system-getty.slice - Slice /system/getty.
[  OK  ] Created slice system-modprobe.slice - Slice /system/modprobe.
[  OK  ] Created slice system-systemd-fsck.slice - Slice /system/systemd-fsck.
[  OK  ] Created slice user.slice - User and Session Slice.
[  OK  ] Started systemd-ask-password-console.path - Dispatch Password Requests to Console Directory Watch.
[  OK  ] Started systemd-ask-password-wall.path - Forward Password Requests to Wall Directory Watch.
[  OK  ] Set up automount proc-sys-fs-binfmt_misc.automount - Arbitrary Executable File Formats File System Automount Point.
[  OK  ] Reached target cryptsetup.target - Local Encrypted Volumes.
[  OK  ] Reached target integritysetup.target - Local Integrity Protected Volumes.
[  OK  ] Reached target paths.target - Path Units.
[  OK  ] Reached target remote-fs.target - Remote File Systems.
[  OK  ] Reached target slices.target - Slice Units.
[  OK  ] Reached target swap.target - Swaps.
[  OK  ] Reached target veritysetup.target - Local Verity Protected Volumes.
[  OK  ] Listening on systemd-initctl.socket - initctl Compatibility Named Pipe.
[  OK  ] Listening on systemd-journald-dev-log.socket - Journal Socket (/dev/log).
[  OK  ] Listening on systemd-journald.socket - Journal Socket.
[  OK  ] Listening on systemd-udevd-control.socket - udev Control Socket.
[  OK  ] Listening on systemd-udevd-kernel.socket - udev Kernel Socket.
[  OK  ] Mounted dev-hugepages.mount - Huge Pages File System.
[  OK  ] Mounted dev-mqueue.mount - POSIX Message Queue File System.
[  OK  ] Mounted sys-kernel-debug.mount - Kernel Debug File System.
[  OK  ] Mounted sys-kernel-tracing.mount - Kernel Trace File System.
[  OK  ] Finished kmod-static-nodes.service - Create List of Static Device Nodes.
[  OK  ] Started systemd-journald.service - Journal Service.
[  OK  ] Started systemd-udevd.service - Rule-based Manager for Device Events and Files.
[  OK  ] Started systemd-resolved.service - Network Name Resolution.
[  OK  ] Started systemd-timesyncd.service - Network Time Synchronization.
[  OK  ] Reached target network.target - Network.
[  OK  ] Reached target network-online.target - Network is Online.
[  OK  ] Started NetworkManager.service - Network Manager.
[  OK  ] Started wpa_supplicant.service - WPA supplicant.
[  OK  ] Started dbus.service - D-Bus System Message Bus.
[  OK  ] Reached target basic.target - Basic System.
[  OK  ] Started accounts-daemon.service - Accounts Service.
[  OK  ] Started alsa-state.service - Manage Sound Card State (restore and store).
[  OK  ] Started bluetooth.service - Bluetooth service.
[  OK  ] Started cron.service - Regular background program processing daemon.
[  OK  ] Started cups.service - CUPS Scheduler.
[  OK  ] Started gdm.service - GNOME Display Manager.
[  OK  ] Started ssh.service - OpenBSD Secure Shell server.
[  OK  ] Started portfolio.service - Portfolio Web Server.
[  OK  ] Reached target multi-user.target - Multi-User System.
[  OK  ] Reached target graphical.target - Graphical Interface.
[  OK  ] Finished update-utmp.service - Record System Boot/Shutdown in UTMP.
[  OK  ] Reached target timers.target - Timer Units.
[  OK  ] Reached target sockets.target - Socket Units.

Portfolio OS v${version}
keihani login: sepehr (automatic login)
Last login: Tue Dec  8 12:00:00 UTC 2026 on tty1
sepehr@keihani:~$ `}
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