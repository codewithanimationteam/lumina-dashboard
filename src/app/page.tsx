import { getCourses } from "@/lib/courses";
import Sidebar from "@/components/Sidebar";
import BottomNav from "@/components/BottomNav";
import BentoGrid from "@/components/BentoGrid";

export default async function Home() {
  const courses = await getCourses();

  return (
    <div className="relative z-10 flex min-h-dvh">
      <Sidebar />
      <main className="flex-1 px-5 pb-24 pt-6 md:px-[30px] md:pb-14">
        <header className="mb-[22px] flex items-center justify-between">
          <span className="text-[13px] text-text-low">
            Your learning, all in one place
          </span>
        </header>
        <BentoGrid courses={courses} />
      </main>
      <BottomNav />
    </div>
  );
}
