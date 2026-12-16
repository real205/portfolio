"use client";

import { useLayoutEffect, useRef, useState, useEffect } from "react";
import Image from "next/image";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { X, ExternalLink, CheckCircle2 } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface ProjectItem {
  id: number;
  title: string;
  period: string;
  description: string;
  tech: string[];
  client: string;
  image: string;
  role: string;
  highlights: string[];
  liveUrl?: string;
}

export default function Projects() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const horizontalRef = useRef<HTMLDivElement>(null);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null,
  );

  useLayoutEffect(() => {
    gsap.registerPlugin(ScrollTrigger);

    const section = sectionRef.current;
    const horizontal = horizontalRef.current;
    if (!section || !horizontal) return;

    const mm = gsap.matchMedia();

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

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") setSelectedProject(null);
    };

    if (selectedProject) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflow = "unset";
    }

    return () => {
      document.body.style.overflow = "unset";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [selectedProject]);

  return (
    <>
<section
  ref={sectionRef}
  id="projects"
  className="relative bg-gray-50 dark:bg-gray-900 text-white min-h-screen md:h-screen overflow-x-hidden md:overflow-visible"
>
        <div className="w-full bg-gray-50/90 dark:bg-gray-900/90 backdrop-blur-sm">
          <div className="px-4 sm:px-6 md:px-10 pt-20 sm:pt-24 md:pt-12 pb-6 sm:pb-8 md:pb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-2">
            <h2 className="barlow-condensed-medium uppercase text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-extrabold text-gray-900 dark:text-white opacity-60 break-words leading-none">
              Projects
            </h2>
            <p className="text-xs sm:text-sm text-gray-500 dark:text-gray-400">
              카드를 클릭하면 상세 내용을 확인할 수 있습니다
            </p>
          </div>
        </div>

        <div
          ref={horizontalRef}
          className="flex flex-col md:flex-row items-stretch md:items-center px-4 sm:px-6 md:px-10 gap-6 md:gap-0 pb-16 md:pb-0 w-full md:w-max"
        >
          {projects.map((project) => (
            <div
              key={project.id}
              onClick={() => setSelectedProject(project)}
              role="button"
              tabIndex={0}
              onKeyDown={(e) => {
                if (e.key === "Enter" || e.key === " ")
                  setSelectedProject(project);
              }}
              className="group cursor-pointer shrink-0 w-full md:w-[65vw] lg:w-[50vw] max-w-3xl bg-white dark:bg-gray-800 rounded-2xl shadow-2xl overflow-hidden mx-0 md:mx-[2.5vw] transition-transform duration-300 hover:-translate-y-1"
            >
              <div className="relative h-[45vh] sm:h-[50vh] md:h-[52vh] overflow-hidden bg-gray-100 dark:bg-gray-700">
                <Image
                  src={project.image}
                  alt={project.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 60vw"
                  className="object-cover transition-transform duration-500 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/35 to-transparent flex items-end p-5 sm:p-6 md:p-8">
                  <div className="w-full">
                    <div className="flex items-center justify-between text-xs sm:text-sm text-white/80 mb-1">
                      <span>{project.client}</span>
                    </div>
                    <h3 className="text-lg sm:text-xl md:text-2xl lg:text-3xl font-extrabold text-white leading-tight mb-2 break-words">
                      {project.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-white/80 mt-2 sm:mt-3 max-w-lg line-clamp-2">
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
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.2 }}
              onClick={(e) => e.stopPropagation()}
              className="relative w-full max-w-2xl max-h-[88vh] overflow-y-auto bg-gray-900 border border-white/15 rounded-2xl shadow-2xl text-white"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="모달 닫기"
                className="absolute top-4 right-4 z-10 p-2 rounded-full bg-black/60 hover:bg-black text-white transition-colors"
              >
                <X className="w-5 h-5" />
              </button>

              <div className="relative h-52 sm:h-64 w-full bg-gray-800">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-gray-900 via-gray-900/20 to-transparent" />
              </div>

              <div className="p-6 sm:p-8 -mt-6 relative">
                <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm text-blue-400 font-medium mb-2">
                  <span>{selectedProject.client}</span>
                  <span>·</span>
                  <span className="text-gray-400">
                    {selectedProject.period}
                  </span>
                </div>

                <h3 className="text-2xl sm:text-3xl font-extrabold text-white mb-4 leading-snug">
                  {selectedProject.title}
                </h3>

                <div className="inline-block px-3 py-1 rounded-lg bg-white/10 text-sm text-gray-200 mb-6">
                  담당 역할:{" "}
                  <span className="font-semibold text-white">
                    {selectedProject.role}
                  </span>
                </div>

                <p className="text-sm sm:text-base text-gray-300 leading-relaxed mb-6">
                  {selectedProject.description}
                </p>

                <div className="mb-6">
                  <h4 className="text-sm uppercase tracking-wider text-gray-400 font-semibold mb-3">
                    Key Highlights & Contributions
                  </h4>
                  <ul className="space-y-2.5">
                    {selectedProject.highlights.map((item, idx) => (
                      <li
                        key={idx}
                        className="flex items-start gap-2.5 text-sm sm:text-base text-gray-200"
                      >
                        <CheckCircle2 className="w-5 h-5 text-blue-400 shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <div className="mb-4">
                  <h4 className="text-sm uppercase tracking-wider text-gray-400 font-semibold mb-3">
                    Tech Stack
                  </h4>
                  <div className="flex flex-wrap gap-2">
                    {selectedProject.tech.map((tech, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 bg-blue-500/15 border border-blue-400/30 text-blue-300 text-xs sm:text-sm rounded-full"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>

                {selectedProject.liveUrl && (
                  <div className="mt-6 pt-4 border-t border-white/10">
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 bg-blue-600 hover:bg-blue-700 text-white text-sm font-medium rounded-lg transition-colors"
                    >
                      <span>사이트 방문하기</span>
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

const projects: ProjectItem[] = [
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
    role: "프론트엔드 구축 및 운영",
    highlights: [
      "금융권 웹 접근성 표준 준수 및 다양한 모바일 기기 크로스 브라우징 최적화",
      "CMS 기반 이벤트 페이지 공통 템플릿 모듈화로 프로모션 제작 공수 단축",
    ],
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
    role: "프론트엔드 PL · 아키텍처 설계",
    highlights: [
      "Next.js와 TypeScript 기반의 어드민 프로젝트 초기 세팅 및 공통 UI 컴포넌트 설계",
      "프론트엔드 파트 리딩(PL)을 통한 코드 컨벤션 수립 및 개발 일정 조율",
    ],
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
    role: "인터랙티브 웹 구축 및 운영",
    highlights: [
      "갤럭시 신제품 런칭에 맞춘 PC·모바일 통합 반응형 프로모션 UI 구현",
      "고해상도 미디어 리소스 최적화 및 부드러운 스크롤 인터랙션 적용",
    ],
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
    role: "프론트엔드 개발 · UI 컴포넌트 구현",
    highlights: [
      "Node.js 및 EJS 템플릿 엔진 환경에서 재사용 가능한 포털 공통 레이아웃 설계",
      "백엔드 API 데이터 바인딩 및 사용자 대시보드 화면 구현",
    ],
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
    role: "UI 설계 및 웹 퍼블리싱 100%",
    highlights: [
      "기업 브랜드 아이덴티티를 반영한 반응형 메인 및 서브 페이지 단독 구축",
      "시맨틱 마크업 적용을 통한 검색엔진 최적화(SEO) 및 웹 표준 준수",
    ],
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
    role: "React 프론트엔드 개발 · 유지보수",
    highlights: [
      "배송 주문 접수 및 실시간 상태 조회를 위한 핵심 사용자 플로우 UI 개발",
      "장기 운영 기간 동안 사용자 피드백 반영 및 상태 관리 로직 고도화",
    ],
  },
];

