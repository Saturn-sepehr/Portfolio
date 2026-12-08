
import SiteLayout from "@/Components/SiteLayout";

export default function HomeLayout({ children }) {
  return <SiteLayout HasBoot={true}>{children}</SiteLayout>;
}
