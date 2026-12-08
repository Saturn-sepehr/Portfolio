import { BigTitle, Box, Divider, FilledBox, MdTitle, Note, SmTitle, Text } from "@/Components/CRT/Common";
import Header from "@/Components/CRT/Header";
import Display from "@/Components/Display";



export default function Home() {
  return (
   
    <main className="h-full flow-root">
      <Header></Header>
      <Box className="mt-12 md:mt-14">
        <BigTitle>Hello!</BigTitle>
        <MdTitle>This message is directly from the royal castle</MdTitle>
        <SmTitle>As the King's decree states</SmTitle>
        <Text>The Operating system popular within the kingdom known as "Portfolio OS" is rightfully created by ms.Nahid and no body has any right to copy it</Text>
        <Divider></Divider>
        <Note>- The royal castle</Note>
        <FilledBox></FilledBox>
      </Box>
    </main>
     
  
  );
}
