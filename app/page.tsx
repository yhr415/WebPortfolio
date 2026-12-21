import Image from "next/image";
import { Header } from "@/components/Header";
import { Reveal } from "@/components/Reveal";
import moonImage from "@/public/images/moon-transparent.png";
import portfolioImage from "@/public/images/portfolio-transparent.png";

// 스크롤 한 번에 한 화면씩 넘어가는 섹션들 (순서대로 표시됨)
const sections = [
  { id: "works", label: "01", title: "Works", description: "Works section description goes here." },
  { id: "projects", label: "02", title: "Projects", description: "Projects section description goes here." },
];

export default function Home() {
  return (
    // 스크롤 컨테이너: snap-y snap-mandatory 가 "한 화면씩 딱딱 멈추기"를 담당
    <main className="relative isolate h-screen snap-y snap-mandatory overflow-y-scroll">
      {/* 고정 배경색 */}
      <div aria-hidden className="pointer-events-none fixed inset-0 -z-10 bg-background" />

      {/* 고정 헤더: 어느 섹션에 있든 항상 위에 보임 */}
      <div className="fixed inset-x-0 top-0 z-20 px-6 py-8 md:px-14 md:py-10">
        <Header />
      </div>

      {/* 첫 화면: 달 + Portfolio */}
      <section id="home" className="relative h-screen snap-start overflow-hidden">
        {/* 달 */}
        <div className="absolute left-1/2 top-[25%] w-[60vw] aspect-[1366/768] -translate-x-1/2">
          <Image
            src={moonImage}
            alt=""
            fill
            preload
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>

        {/* Portfolio 글자 */}
        <div className="absolute left-1/2 top-[-15%] w-[40vw] aspect-[1366/768] -translate-x-1/2">
          <Image
            src={portfolioImage}
            alt=""
            fill
            preload
            unoptimized
            sizes="100vw"
            className="object-cover object-center"
          />
        </div>
      </section>

      {/* 다음 화면들 */}
      {sections.map((section) => (
        <section
          key={section.id}
          id={section.id}
          className="flex h-screen snap-start items-center px-6 md:px-14"
        >
          <Reveal className="flex max-w-3xl flex-col gap-6">
            <p className="text-sm uppercase tracking-[0.2em] text-blue02">{section.label}</p>
            <h2 className="text-5xl font-semibold tracking-tight md:text-7xl">{section.title}</h2>
            <p className="text-lg text-white01/80">{section.description}</p>
          </Reveal>
        </section>
      ))}
    </main>
  );
}
