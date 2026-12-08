
import Header from "@/Components/CRT/Header";
import SiteLayout from "@/Components/SiteLayout";

export default function HomeLayout({ children }) {
  return <SiteLayout>
    <Header></Header>
    <div className="pt-12 md:pt-14 flow-root">
    {children}
    </div>
    
    </SiteLayout>;
}
