import { ProjectData } from "@/types/projects";

export const productProjects: ProjectData[] = [
  {
    id: 1,
    title: "Gloit",
    name: "글로잇",
    logoImg: "/images/projects/productionSection/logo/gloit.svg",
    thumbnailImg: "/images/projects/productionSection/thumbnail/gloit.png",
    description:
      "Next.js 16 · Server Actions 기반으로 기획부터 배포·운영까지 0-to-1 단독 구축한 블로그 마케팅 올인원 SaaS 플랫폼입니다. 광고주·블로거·운영자 3개 도메인(95개 화면)과 32개 서버 규칙 모듈, PostgreSQL 동시성 제어 및 자동 정산 로직을 설계·구현했습니다.",
  },
  {
    id: 2,
    title: "CatchRank",
    name: "캐치랭크",
    logoImg: "/images/projects/productionSection/logo/catchrank.svg",
    thumbnailImg: "/images/projects/productionSection/thumbnail/catchrank.png",
    description:
      "운영 중인 광고·리워드 플랫폼의 프론트엔드 아키텍처 고도화와 핵심 도메인 개발을 전담했습니다. 19개 이상 상품 페이지에 분산된 다날 PG 결제 로직을 공용 훅으로 통합하고, iOS WebView 결제 복귀 레이스 컨디션 해결 및 정산·환불 백오피스를 구축했습니다.",
  },
  {
    id: 3,
    title: "Deokhugam",
    name: "덕후감",
    logoImg: "/images/projects/productionSection/logo/deokhugam.svg",
    thumbnailImg: "/images/projects/productionSection/thumbnail/deokhugam.png",
    description:
      "부트캠프 교육기관의 의뢰를 받아 백엔드 수강생 실습용 표준 클라이언트로 구축한 유급 프로젝트입니다. 프론트엔드 리드를 맡아 Next.js 15 · React 19 기반으로 제네릭 커서 무한스크롤, 반응형 컬럼 계산 훅, 바코드 ISBN OCR 연동 및 HTTP 상태별 에러 UI 체계를 설계했습니다.",
  },
];

export const frontendProjects: ProjectData[] = [
  {
    id: 1,
    title: "Albaform",
    name: "알바폼",
    logoImg: "/images/projects/frontendSection/logo/albaform.svg",
    thumbnailImg: "/images/projects/frontendSection/thumbnail/albaform.png",
    description:
      "협업 사이드 프로젝트로 진행한 NEXT App Router 및 SSR/CSR 통합 기반 긱워커 취업 매칭 플랫폼으로, 핵심 역할을 맡아 약 85~90%의 개발을 직접 수행하며 팀을 리딩했습니다.",
  },
  {
    id: 2,
    title: "Pandamarket",
    name: "판다마켓",
    logoImg: "/images/projects/frontendSection/logo/pandamarket.svg",
    thumbnailImg: "/images/projects/frontendSection/thumbnail/pandamarket.png",
    description:
      "개인 프로젝트로 진행한 NEXT Page Router 기반 중고거래 및 커뮤니티 통합 플랫폼입니다. 일부 중복 페이지는 완성하지 않았지만, 대부분의 기능과 페이지를 직접 구현해 완성도를 높였습니다.",
  },
  {
    id: 3,
    title: "GlobalNomad",
    name: "글로벌노마드",
    logoImg: "/images/projects/frontendSection/logo/globalnomad.svg",
    thumbnailImg: "/images/projects/frontendSection/thumbnail/globalnomad.png",
    description:
      "부트캠프 협업 프로젝트로 진행한 NEXT App Router 기반 체험 예약 플랫폼에서, ‘내 예약 현황 리스트 페이지'와 '별점 기능' 구현을 맡아 개발했습니다.",
  },
  {
    id: 4,
    title: "Taskify",
    name: "테스키파이",
    logoImg: "/images/projects/frontendSection/logo/taskify.svg",
    thumbnailImg: "/images/projects/frontendSection/thumbnail/taskify.png",
    description:
      "부트캠프 협업 프로젝트로 진행한 NEXT Page Router 기반 CSR 워크플로우 관리 서비스로, '대시보드 수정 페이지'와 '초대하기' 그리고 '프로필 수정' 등 일부 기능을 추가로 맡아 개발을 완수했습니다.",
  },
  {
    id: 5,
    title: "Rolling",
    name: "롤링",
    logoImg: "/images/projects/frontendSection/logo/rolling.svg",
    thumbnailImg: "/images/projects/frontendSection/thumbnail/rolling.png",
    description:
      "React 기반 익명 롤링페이퍼 서비스로 부트캠프 협업 프로젝트의 팀장을 맡아 팀 리딩을 진행했으며, '롤링페이퍼 목록 페이지'와 상세 페이지의 '이모지 감정 표현' 기능을 개발했습니다.",
  },
];

export const publishingProjects: ProjectData[] = [
  {
    id: 1,
    title: "Publisher Portfolio",
    name: "퍼블리셔 포트폴리오",
    logoImg: "/images/projects/publishingSection/logo/portfolio.svg",
    thumbnailImg: "/images/projects/publishingSection/thumbnail/portfolio.png",
    description:
      "HTML, CSS, jQuery 기반으로 제작한 웹 퍼블리셔 이력용 반응형 포트폴리오로, 디자인·실무 퍼블리싱 작업물을 수록한 프로젝트입니다.",
  },
  {
    id: 2,
    title: "Becelo",
    name: "비셀로",
    logoImg: "/images/projects/publishingSection/logo/becelo.svg",
    thumbnailImg: "/images/projects/publishingSection/thumbnail/becelo.png",
    description:
      "기존 PHP 기반 그누보드 사이트를 모바일 반응형 대응과 접근성 향상을 중심으로, 레거시 코드 구조를 개선하고 유지보수가 쉬운 퍼블리싱 구조로 재정비하였습니다.",
  },
  {
    id: 3,
    title: "Fansign",
    name: "팬사인",
    logoImg: "/images/projects/publishingSection/logo/fansign.svg",
    thumbnailImg: "/images/projects/publishingSection/thumbnail/fansign.png",
    description:
      "Flutter(Dart) 기반 앱 개발에 참여하며 화면 구성 및 코드 설명을 정리한 HTML/CSS 가이드 페이지를 제작하였습니다.",
  },
  {
    id: 4,
    title: "TravelyMap",
    name: "트리블리맵",
    logoImg: "/images/projects/publishingSection/logo/travelyMap.svg",
    thumbnailImg: "/images/projects/publishingSection/thumbnail/travelyMap.png",
    description:
      "React 기반 웹앱 프로젝트에서 퍼블리셔로 참여하여, 퍼블리싱 코드를 직접 작성했습니다. 작성한 코드는 GitHub으로 관리하며, 이후 유지보수 작업을 맡아 진행했습니다.",
  },
  {
    id: 5,
    title: "HomtStudio",
    name: "홈트스튜디오",
    logoImg: "/images/projects/publishingSection/logo/homtStudio.svg",
    thumbnailImg: "/images/projects/publishingSection/thumbnail/homtStudio.png",
    description:
      "HTML, CSS 기반으로 웹앱 퍼블리싱 작업을 진행했으며, 페이지의 기본 뼈대를 만들어 개발 연동용 퍼블리싱 코드를 개발자에게 전달하는 역할을 맡았습니다.",
  },
  {
    id: 6,
    title: "Ketock",
    name: "키톡",
    logoImg: "/images/projects/publishingSection/logo/ketock.svg",
    thumbnailImg: "/images/projects/publishingSection/thumbnail/ketock.png",
    description:
      "HTML과 CSS를 사용해 웹앱의 기본 레이아웃을 퍼블리싱했고, 개발자와 협업을 위해 완성된 퍼블리싱 코드를 제공했습니다.",
  },
];
