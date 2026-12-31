import { Nav } from "@/app/_components/Nav";
import { Footer } from "@/app/_components/Footer";
import { Courses } from "@/app/(home)/_components/Courses";

export const metadata = {
  title: "Courses",
  description: "Pick a language to learn with Wuko.",
};

export default function CoursesPage() {
  return (
    <>
      <Nav />
      <main id="content" tabIndex={-1} className="courses-page">
        <Courses as="h1" />
      </main>
      <Footer />
    </>
  );
}
