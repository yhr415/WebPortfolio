import Link from "next/link";

export function HeroCopy() {
  return (
    <div className="flex max-w-4xl flex-col gap-8">
      {/* 작은 라벨 */}
      <p className="text-sm uppercase tracking-[0.2em] text-blue02">NO. 01</p>

      {/* 캐치프레이즈 */}
      <h1 className="font-serif text-5xl font-bold leading-[1.05] tracking-tight md:text-7xl lg:text-8xl">
        실무를 이해하는
        <br />
        기획자
      </h1>

      {/* 설명 */}
      <p className="max-w-xl text-lg leading-relaxed text-white01/80 md:text-xl">
        물리학 기반 공학적 이해도와 사용자 리서치, 프로토타이핑 역량을 겸비한 기획자입니다. 다양한 툴을 통해 프로덕트를 완성해본 경험을 바탕으로
        <br />
        아티스트/개발자의 작업 언어를 이해할 수 있으며, 기획부터 실제 구현까지 막힘없이 연결할 수 있습니다. 
      </p>

      {/* 링크 */}
      <div className="flex flex-wrap items-center gap-10 pt-2">
        <Link
          href="/projects"
          className="group flex items-center gap-3 border-b border-white01 pb-2 text-lg font-medium"
        >
          Primary Link
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
        <Link
          href="/contact"
          className="group flex items-center gap-3 border-b border-blue02/60 pb-2 text-lg text-blue02 transition-colors hover:text-white01"
        >
          Secondary Link
          <span className="transition-transform group-hover:translate-x-1">→</span>
        </Link>
      </div>
    </div>
  );
}
