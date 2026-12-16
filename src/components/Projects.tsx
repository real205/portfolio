"use client";

import { useLayoutEffect, useRef } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/dist/ScrollTrigger";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger);
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    const section = sectionRef.current;
    const horizontal = horizontalRef.current;
    if (!section || !horizontal) return;

    const mm = gsap.matchMedia();

    // 768px 이상에서만 가로 스크롤 실행
    mm.add("(min-width: 768px)", () => {
      const getScrollAmount = () =>
        -(horizontal.scrollWidth - document.documentElement.clientWidth);

      gsap.to(horizontal, {
        x: getScrollAmount,
        ease: "none",
        scrollTrigger: {
          trigger: section,
          start: "top top",
          end: () => `+=${Math.abs(getScrollAmount())}`,
          pin: true,
          scrub: 1,
          anticipatePin: 1,
          invalidateOnRefresh: true,
        },
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="projects"
      className="relative bg-gray-50 dark:bg-gray-900 text-white min-h-screen md:h-screen flex flex-col justify-center overflow-x-hidden"
    >
      {/* 상단 타이틀 */}
      <div className="w-full bg-gray-50/90 dark:bg-gray-900/90 backdrop-blur-sm">
        <h2 className="barlow-condensed-medium uppercase text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-12 pb-6 sm:pb-8 md:pb-10 font-extrabold text-gray-900 dark:text-white opacity-60 break-words">
          Projects
        </h2>
      </div>

      {/* 가로 스크롤 영역 (데스크톱) / 세로 나열 (모바일) */}
      <div
        ref={horizontalRef}
        className="flex flex-col md:flex-row items-stretch md:items-center px-4 sm:px-6 md:px-10 gap-6 md:gap-0 pb-16 md:pb-0 w-full md:w-max"
      >
        {projects.map((project) => (
          <div
            key={project.id}
            className="shrink-0 w-full md:w-[65vw] lg:w-[50vw] max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden mx-0 md:mx-[2.5vw]"
          >
            <div className="relative h-[45vh] sm:h-[50vh] md:h-[52vh] overflow-hidden bg-gray-100 dark:bg-gray-700">
              <Image
                src={project.image}
                alt={project.title}
                fill
                sizes="(max-width: 768px) 100vw, 60vw"
                className="object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-black/85 via-black/30 to-transparent flex items-end p-5 sm:p-6 md:p-8">
                <div className="w-full">
                  <div className="text-xs sm:text-sm text-white/80 mb-1">
                    {project.client}
                  </div>
                  <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-2 break-words">
                    {project.title}
                  </h3>
                  <p className="text-xs sm:text-sm text-white/80 mt-2 sm:mt-3 max-w-lg line-clamp-2 sm:line-clamp-3">
                    {project.description}
                  </p>
                  <div className="mt-3 sm:mt-4 flex flex-wrap gap-1.5 sm:gap-2">
                    {project.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-2.5 py-0.5 sm:py-1 bg-white/15 backdrop-blur-xs text-white text-xs sm:text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                  <p className="text-white/60 mt-3 text-xs">
                    {project.period}
                  </p>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}

const projects = [
  {
    id: 1,
    title: "신한카드 신규페이지 구축 및 이벤트 페이지 운영",
    period: "2025.12 ~ 2026.10",
    description:
      "신한카드 신규페이지 구축 및 이벤트 페이지 운영. CMS 기반 웹사이트 구축 및 유지보수, 이벤트 페이지 제작 및 운영",
    tech: ["HTML", "CSS", "JavaScript", "GitLab", "Figma", "CMS"],
    client: "신한카드",
    image:
      "https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&q=80",
  },
  {
    id: 2,
    title: "LG 에너지솔루션 비셀체크 어드민",
    period: "2025.07 ~ 2025.10",
    description:
      "React 기반 어드민 시스템 구축 및 컴포넌트 구조 설계. PL로서 프로젝트 전체를 리딩하며 효율적인 개발 환경 구축",
    tech: ["React", "Next.js", "TypeScript", "Tailwind CSS"],
    client: "LG에너지솔루션",
    image:
      "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?w=800&q=80",
  },
  {
    id: 3,
    title: "삼성 갤럭시 스튜디오",
    period: "2025.03 ~ 2025.04",
    description:
      "갤럭시 신제품 및 캠퍼스 프로모션 웹사이트 구축 및 운영 (PC, MOBILE)",
    tech: ["HTML", "CSS", "JavaScript"],
    client: "PTKOREA",
    image:
      "https://images.unsplash.com/photo-1677442136019-21780ecad995?w=800&q=80",
  },
  {
    id: 4,
    title: "SK C&C AI 포털 구축",
    period: "2025.01 ~ 2025.02",
    description: "EJS 기반 AI 포털 웹사이트 구축 및 컴포넌트 개발",
    tech: ["EJS", "Node.js", "JavaScript"],
    client: "SK C&C",
    image:
      "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?w=800&q=80",
  },
  {
    id: 5,
    title: "빅터 인터트레이드",
    period: "2024.11 ~ 2024.12",
    description: "기업 웹사이트 UI 설계 및 퍼블리싱",
    tech: ["HTML", "CSS", "JavaScript"],
    client: "드래프트",
    image:
      "https://images.unsplash.com/photo-1553413077-190dd305871c?w=800&q=80",
  },
  {
    id: 6,
    title: "빅토리 딜리버리",
    period: "2023.01 ~ 2025.05",
    description: "React 기반 배송 플랫폼 웹사이트 신규 구축 및 컴포넌트 개발",
    tech: ["React", "JavaScript"],
    client: "로지포커스",
    image:
      "https://images.unsplash.com/photo-1561214115-f2f134cc4912?w=800&q=80",
  },
];
