"use client"
import { BigTitle, Box, BoxBtn, Divider, FilledBox, MdTitle, Note, SmTitle, Text, TextBtn } from "@/Components/CRT/Common";
import Header from "@/Components/CRT/Header";
import Display from "@/Components/Display";
import packageJson from "../../package.json";
const name = packageJson.username


export default function Home() {
  return (
   
    <main className="h-full flow-root">
      <Note className="typewriter">{name}@keihani:~$ ./portfolio.sh</Note>

      <div className="mt-5">
        <MdTitle className="priority-7 time-0.2 typewriter">Hello!</MdTitle>
        <SmTitle className="priority-8 typewriter">I'm {name.charAt(0).toUpperCase() + name.slice(1)} Keihani Nezhad (also spelled Nejad)</SmTitle>
      </div>
    </main>
     
  
  );
}
