import { Navbar } from '@/components/Navbar';
import { LeftSidebar } from '@/components/LeftSidebar';
import { Feed } from '@/components/Feed';
import { RightSidebar } from '@/components/RightSidebar';

export default function Home() {
  return (
    <>
      <Navbar />
      <div className="flex flex-1 overflow-visible w-full max-w-[1440px] mx-auto relative flex-col lg:flex-row">
        <LeftSidebar />
        <Feed />
        <RightSidebar />
      </div>
    </>
  );
}
