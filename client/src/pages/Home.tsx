/**
 * 이너스뮤직 축가 상품안내 랜딩페이지
 * Design: 사회 상품 홈페이지와 동일한 디자인 시스템
 * - 브랜드 컬러: 민트 (#5BBCB4)
 * - 다크/라이트 섹션 교차
 * - 영문 대문자 섹션 라벨 + 한글 제목
 * - Playfair Display + Noto Sans KR
 * - 네비게이션 바 (sticky, 민트 CTA)
 * - 플로팅 버튼 (카카오톡 + 싱어 프로필) - 3초 라벨 표시
 */
import { useEffect, useRef, useState, useCallback } from "react";
import { motion, useInView, AnimatePresence } from "framer-motion";
import {
  Mic, Music, Star, CheckCircle, Calendar, Users,
  MessageSquare, ChevronDown, ChevronLeft, ChevronRight,
  Play, Award, Shield, Heart, Phone, ExternalLink,
  Sparkles, FileText, Headphones, Clock, MapPin, User, X,
  Pause, Volume2, PartyPopper
} from "lucide-react";
import { Accordion, AccordionItem, AccordionTrigger, AccordionContent } from "@/components/ui/accordion";
import InusCardPopup from "@/components/InusCardPopup";
import FloatingButtonsNew from "@/components/FloatingButtons";
import QuickNav from "@/components/QuickNav";
import HeroProof from "@/components/brand/HeroProof";
import ServiceCrossNav from "@/components/brand/ServiceCrossNav";

/* ─── Image URLs ─── */
const IMAGES = {
  hero: "/images/hero-banner.webp",
  singer: "/images/singer-stage.webp",
  reviewBg: "/images/hero-banner.webp",
  eventBg: "/images/hero-banner.webp",
  ctaBg: "/images/singer-stage.webp",
};

const MINT = "#5BBCB4";
const DARK_BG = "#1a1a1a";
const DARK_CARD = "#222222";

/* ─── Links ─── */
const LINKS = {
  kakao: "https://pf.kakao.com/_wxovaM/chat",
  package: "https://www.inusmusic.com/package",
  reviewAll: "http://musicin.godohosting.com/bbs/board.php?bo_table=forum",
  singerPremium: "https://blog.naver.com/PostThumbnailList.nhn?blogId=inusmusics&from=postList&categoryNo=60",
  singerBest: "https://blog.naver.com/PostThumbnailList.nhn?blogId=inusmusics&from=postList&categoryNo=70",
  singerStandard: "https://blog.naver.com/PostThumbnailList.nhn?blogId=inusmusics&from=postList&categoryNo=61",
  ctaVideo: "https://www.youtube.com/playlist?list=PL1QdKg932DWJUTbAhctW6hoyJ6RtG3M4m",
  ctaReserve: "https://blog.naver.com/inusmusics/223023961320",
  ctaReview: "https://blog.naver.com/inusmusics/223023835728",
  ctaHistory: "https://blog.naver.com/inusmusics/221231802647",
  ctaBooking: "https://www.inusmc.co.kr/weekend-performance",
};

/* ─── Song Links ─── */
const SONGS = [
  { artist: "규현", song: "화려하지 않은 고백", url: "https://www.youtube.com/watch?v=EIlHbCfHUfI" },
  { artist: "구윤회", song: "Marry Me", url: "https://www.youtube.com/watch?v=c8LUBh939qQ" },
  { artist: "성시경", song: "내게 오는 길", url: "https://www.youtube.com/watch?v=zH3OWtNIFcA" },
  { artist: "이선희", song: "그중에 그대를 만나", url: "https://www.youtube.com/watch?v=y_3FwSTIM8w" },
  { artist: "제이세라", song: "언제나 사랑해", url: "https://www.youtube.com/watch?v=8v3ecTXfycY" },
  { artist: "케이시", song: "너의 발걸음에 빛을 비춰줄게", url: "https://www.youtube.com/watch?v=ncOaEidJbos" },
  { artist: "정인", song: "오르막길", url: "https://www.youtube.com/watch?v=XCfVOudIBlQ" },
  { artist: "멜로망스", song: "선물", url: "https://www.youtube.com/watch?v=KZPlcGF7fA8" },
  { artist: "이석훈", song: "그대를 사랑하는 10가지 이유", url: "https://www.youtube.com/watch?v=i8wAJXBbJJY" },
  { artist: "전미도", song: "사랑하게 될 줄 알았어", url: "https://www.youtube.com/watch?v=9JzqLSJX3n8" },
];

/* ─── Video Links (수정: 첫번째 영상 링크 교체) ─── */
const VIDEOS = [
  { url: "https://youtu.be/WdMo7RjWoiw?si=l5KiTXE8QzmOoMfw", id: "WdMo7RjWoiw", label: "\"멜로망스 사랑인가봐\" 국방컨벤션 진행" },
  { url: "https://youtu.be/Oq3INO5PIsU?si=jQhjpik7p45RvGAa", id: "Oq3INO5PIsU", label: "결혼식축가 \"알렉스-그대라면\"" },
  { url: "https://youtu.be/ncOaEidJbos?si=VoOTE-sDzr26U0b4", id: "ncOaEidJbos", label: "웨딩싱어 축가 \"케이시 너의 발걸음에 빛을 비춰줄게\"" },
  { url: "https://youtu.be/XCfVOudIBlQ?si=ftqqC_ildNw5MZO0", id: "XCfVOudIBlQ", label: "웨딩싱어 축가 \"정인-오르막길\"" },
];

/* ─── Review Images ─── */
const REVIEW_IMAGES: string[] = [
  "/images/review1_aeb003e0.jpg",
  "/images/review2_6784a278.jpg",
  "/images/review3_9b079cec.jpg",
  "/images/review4_247501cc.jpg",
  "/images/review5_fff60f93.jpg",
  "/images/review6_1c1707e6.jpg",
  "/images/review7_8d1ec07b.jpg",
];

/* ─── Singer Profiles ─── */
const SINGER_PROFILES: { name: string; career: string; desc: string; image: string; profileUrl: string; grade: "premium" | "best" | "standard"; styles: string[]; videoId?: string; audioFile?: string }[] = [
  { name: "김영일", career: "축가 400회 이상", desc: "부드럽고 섬세한 음색의 감성 보컬", image: "/images/singer_kimyoungil_787db8ce.jpg", profileUrl: "https://blog.naver.com/inusmusics/220681337963", grade: "best", styles: ["감성형", "가창력형"], videoId: "EIlHbCfHUfI", audioFile: "/audio/singer-kimyoungil.mp3" },
  { name: "제은빈", career: "축가 500회 이상", desc: "풍부한 경험과 안정적인 라이브로 사랑받는 싱어", image: "/images/singer_jeeunbin_9523ebe9.jpg", profileUrl: "https://blog.naver.com/inusmusics/223539681185", grade: "premium", styles: ["감동형", "뮤지컬형"], videoId: "FxqeCCIcRMM", audioFile: "/audio/singer-jeeunbin.mp3" },
  { name: "박달해", career: "축가 400회 이상", desc: "따뜻한 음색으로 하객의 마음을 사로잡는 싱어", image: "/images/singer_parkdalhae_2db130ed.jpg", profileUrl: "https://blog.naver.com/inusmusics/220678041150", grade: "premium", styles: ["감동형", "가창력형"], videoId: "10dA7Bc-BvA", audioFile: "/audio/singer-parkdalhae.mp3" },
  { name: "이윤주", career: "축가 400회 이상", desc: "다채로운 장르를 소화하는 실력파 싱어", image: "/images/singer_leeyunju_af81750f.jpg", profileUrl: "https://blog.naver.com/inusmusics/223660600728", grade: "best", styles: ["감성형", "뮤지컬형"], videoId: "t1q7eUkXVlk", audioFile: "/audio/singer-leeyunju.mp3" },
  { name: "서동준", career: "축가 300회 이상", desc: "깊은 울림의 보컬로 감동을 선사하는 싱어", image: "/images/singer_seodongjun_059211c6.jpg", profileUrl: "https://blog.naver.com/inusmusics/223969101745", grade: "best", styles: ["감동형", "감성형", "가창력형"], videoId: "Oq3INO5PIsU", audioFile: "/audio/singer-seodongjun.mp3" },
  { name: "한재원", career: "축가 300회 이상", desc: "맑고 고운 미성과 섬세한 감정 표현이 돋보이는 싱어", image: "/images/singer_hanjaewon.jpg", profileUrl: "https://blog.naver.com/inusmusics/224482691185", grade: "best", styles: ["감성형", "가창력형"], videoId: "JV1wwc3DzfY", audioFile: "/audio/singer-hanjaewon.mp3" },
  { name: "최병준", career: "축가 300회 이상", desc: "탄탄한 기본기와 진심 어린 무대로 감동을 전하는 싱어", image: "/images/singer_choibyungjun.jpg", profileUrl: "https://blog.naver.com/inusmusics/224307114690", grade: "best", styles: ["감성형", "가창력형"], videoId: "Ux5ouZOgyj0", audioFile: "/audio/singer-choibyungjun.mp3" },
  { name: "김은서", career: "축가 300회 이상", desc: "따뜻하고 감성적인 음색으로 감동을 전하는 싱어", image: "/images/singer_kimeunseo.jpg", profileUrl: "https://blog.naver.com/inusmusics/224390223975", grade: "standard", styles: ["감동형", "감성형", "뮤지컬형"], videoId: "bRstsEFr6Uk", audioFile: "/audio/singer-kimeunseo.mp3" },
];

// 등급별 "명단" 모달에만 노출되는 추가 인원 (메인 싱어 선택 그리드/슬라이더에는 노출하지 않음)
const ROSTER_ONLY_SINGERS: { name: string; career: string; image: string; grade: "premium" | "best" | "standard" }[] = [
  { name: "임세라", career: "축가 400회 이상", image: "/images/singer_imseira.jpg", grade: "best" },
  { name: "김지유", career: "축가 300회 이상", image: "/images/singer_kimjiyu.jpg", grade: "standard" },
  { name: "김지우", career: "축가 300회 이상", image: "/images/singer_kimjiwoo.jpg", grade: "standard" },
  { name: "김대희", career: "축가 300회 이상", image: "/images/singer_kimdaehee.jpg", grade: "standard" },
];

// 등급별 선정 기준 및 배지 스타일
const GRADE_INFO: Record<"premium" | "best" | "standard", { label: string; criteria: string; color: string; textColor: string }> = {
  premium: { label: "PREMIUM", criteria: "축가 경력 8년 이상", color: "#D4A853", textColor: "#fff" },
  best: { label: "BEST", criteria: "축가 경력 5년 이상", color: MINT, textColor: "#fff" },
  standard: { label: "STANDARD", criteria: "축가 경력 3년 이상", color: "rgba(255,255,255,0.15)", textColor: "rgba(255,255,255,0.85)" },
};

const SINGER_STYLE_FILTERS = [
  { key: "전체", label: "전체", desc: "" },
  { key: "감동형", label: "감동형", desc: "진한 감성과 몰입감 있는 무대" },
  { key: "감성형", label: "감성형", desc: "편안하고 자연스러운 분위기" },
  { key: "가창력형", label: "가창력형", desc: "폭발적인 성량과 안정적인 라이브" },
  { key: "뮤지컬형", label: "뮤지컬형", desc: "드라마틱한 표현력과 무대장악력" },
];

/* ─── Animated Section ─── */
function AnimatedSection({ children, className = "", delay = 0 }: { children: React.ReactNode; className?: string; delay?: number }) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, margin: "-80px" });
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 40 }}
      animate={isInView ? { opacity: 1, y: 0 } : { opacity: 0, y: 40 }}
      transition={{ duration: 0.7, delay, ease: "easeOut" }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

/* ─── Counter Animation ─── */
function AnimatedCounter({ end, suffix = "", duration = 2000 }: { end: number; suffix?: string; duration?: number }) {
  const [count, setCount] = useState(0);
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true });

  useEffect(() => {
    if (!isInView) return;
    let start = 0;
    const step = end / (duration / 16);
    const timer = setInterval(() => {
      start += step;
      if (start >= end) {
        setCount(end);
        clearInterval(timer);
      } else {
        setCount(Math.floor(start));
      }
    }, 16);
    return () => clearInterval(timer);
  }, [isInView, end, duration]);

  return (
    <span ref={ref} className="tabular-nums">
      {count.toLocaleString()}{suffix}
    </span>
  );
}

/* ─── Section Label ─── */
function SectionLabel({ en, sub }: { en: string; sub?: string }) {
  return (
    <div className="text-center mb-4">
      <p className="text-xs tracking-[0.25em] uppercase" style={{ color: MINT }}>
        {en}
      </p>
      {sub && <p className="text-xs text-gray-400 tracking-wider mt-1">{sub}</p>}
    </div>
  );
}

/* ─── Review Slider ─── */
function ReviewSlider({ images }: { images: string[] }) {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    if (images.length === 0) return;
    const timer = setInterval(() => {
      setCurrent((prev) => (prev + 1) % images.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [images.length]);

  if (images.length === 0) {
    return (
      <div className="text-center p-12 rounded-xl border border-gray-200 bg-white">
        <p className="text-gray-400 text-sm">후기 이미지가 준비 중입니다</p>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-xl bg-white shadow-sm">
      <div className="relative aspect-[4/3] md:aspect-[16/9]">
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={images[current]}
            alt={`고객 후기 ${current + 1}`}
            className="absolute inset-0 w-full h-full object-contain bg-white"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5 }}
          />
        </AnimatePresence>
      </div>
      {/* Dots */}
      <div className="flex justify-center gap-2 py-4">
        {images.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2 h-2 rounded-full transition-all duration-300 ${i === current ? "w-6" : "bg-gray-300"}`}
            style={i === current ? { backgroundColor: MINT } : {}}
          />
        ))}
      </div>
      {/* Counter */}
      <p className="text-center text-xs text-gray-400 pb-3">
        {current + 1} / {images.length}
      </p>
    </div>
  );
}

/* ─── Singer Finder Button + Modal ─── */

/**
 * 싱어별 스타일 점수표 (각 항목 0~3)
 * 감동형 / 감성형 / 가창력형 / 뮤지컬형 / 차분형 / 화려형
 * → 설문 답변과 매칭해 변별력 있는 추천
 */
const SINGER_SCORE_MAP: Record<string, Record<string, number>> = {
  "김영일": { 감동형: 1, 감성형: 3, 가창력형: 2, 뮤지컬형: 0, 차분형: 3, 화려형: 0 },
  "제은빈": { 감동형: 2, 감성형: 1, 가창력형: 2, 뮤지컬형: 3, 차분형: 0, 화려형: 3 },
  "박달해": { 감동형: 3, 감성형: 2, 가창력형: 2, 뮤지컬형: 0, 차분형: 2, 화려형: 1 },
  "이윤주": { 감동형: 1, 감성형: 3, 가창력형: 1, 뮤지컬형: 2, 차분형: 2, 화려형: 2 },
  "서동준": { 감동형: 3, 감성형: 1, 가창력형: 3, 뮤지컬형: 0, 차분형: 1, 화려형: 2 },
  "한재원": { 감동형: 2, 감성형: 3, 가창력형: 3, 뮤지컬형: 1, 차분형: 2, 화려형: 0 },
  "최병준": { 감동형: 2, 감성형: 2, 가창력형: 2, 뮤지컬형: 0, 차분형: 2, 화려형: 1 },
  "김은서": { 감동형: 3, 감성형: 3, 가창력형: 1, 뮤지컬형: 2, 차분형: 2, 화려형: 1 },
};

const FINDER_QUESTIONS = [
  {
    id: "song_style",
    question: "축가로 어떤 느낌의 곡을 원하세요?",
    options: [
      { label: "하객 모두가 눈물 흘리는 감동적인 곡", value: "감동형" },
      { label: "잔잔하고 따뜻한 서정적인 발라드", value: "감성형" },
      { label: "성량이 돋보이는 파워풀한 라이브", value: "가창력형" },
      { label: "드라마틱하고 기억에 남는 퍼포먼스", value: "뮤지컬형" },
    ],
  },
  {
    id: "singer_voice",
    question: "어떤 목소리 타입을 선호하세요?",
    options: [
      { label: "진심이 느껴지는 깊고 울림 있는 목소리", value: "감동형" },
      { label: "부드럽고 편안하게 귀에 감기는 목소리", value: "감성형" },
      { label: "넓은 음역과 폭발적인 성량의 목소리", value: "가창력형" },
      { label: "표현력이 풍부한 뮤지컬 스타일 목소리", value: "뮤지컬형" },
    ],
  },
  {
    id: "atmosphere",
    question: "예식 분위기는 어떤 스타일인가요?",
    options: [
      { label: "포근하고 따뜻한 가족 중심 예식", value: "차분형" },
      { label: "세련되고 감각적인 모던 예식", value: "화려형" },
      { label: "클래식하고 정통 격식 있는 예식", value: "감동형" },
      { label: "개성 넘치고 특별한 이색 예식", value: "뮤지컬형" },
    ],
  },
  {
    id: "moment",
    question: "축가 순간에 어떤 장면을 상상하세요?",
    options: [
      { label: "부모님과 하객들이 눈물을 훔치는 장면", value: "감동형" },
      { label: "신랑신부가 서로 바라보며 미소 짓는 장면", value: "감성형" },
      { label: "하객들이 무대에 압도되는 장면", value: "가창력형" },
      { label: "예식장이 뮤지컬 공연장처럼 느껴지는 장면", value: "뮤지컬형" },
    ],
  },
  {
    id: "priority",
    question: "축가 싱어를 고를 때 가장 중요한 건?",
    options: [
      { label: "감정 전달력 — 진심이 느껴지는 무대", value: "감동형" },
      { label: "자연스러움 — 편안하고 따뜻한 분위기", value: "차분형" },
      { label: "실력 — 흔들림 없는 안정적인 라이브", value: "가창력형" },
      { label: "특별함 — 다른 예식과 차별화되는 무대", value: "화려형" },
    ],
  },
];

function SingerFinderButton() {
  // sessionStorage로 결과 복원 (프로필 새탭 후 뒤로가기 대응)
  const [open, setOpen] = useState(() => {
    try { return sessionStorage.getItem("singerFinder_open") === "1"; } catch { return false; }
  });
  const [step, setStep] = useState<"quiz" | "result">(() => {
    try { return (sessionStorage.getItem("singerFinder_step") as "quiz" | "result") || "quiz"; } catch { return "quiz"; }
  });
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<string[]>([]);
  const [result, setResult] = useState<typeof SINGER_PROFILES[0][] | null>(() => {
    try {
      const saved = sessionStorage.getItem("singerFinder_result");
      if (!saved) return null;
      const names: string[] = JSON.parse(saved);
      return names.map(n => SINGER_PROFILES.find(s => s.name === n)!).filter(Boolean);
    } catch { return null; }
  });

  const FILTER_ABBR: Record<string, string> = {
    "감동형": "감동형", "감성형": "감성형", "가창력형": "가창력형", "뮤지컬형": "뮤지컬형",
  };

  // 답변 조합 → 추천 이유 문구
  const [resultReason, setResultReason] = useState<string>(() => {
    try { return sessionStorage.getItem("singerFinder_reason") || ""; } catch { return ""; }
  });
  // 프로필 모달
  const [profileModal, setProfileModal] = useState<typeof SINGER_PROFILES[0] | null>(null);

  const buildReason = (ans: string[]) => {
    const counts: Record<string, number> = { "감동형": 0, "감성형": 0, "가창력형": 0, "뮤지컬형": 0, "차분형": 0, "화려형": 0 };
    ans.forEach((a) => { if (counts[a] !== undefined) counts[a]++; });
    const top = Object.entries(counts).sort((a, b) => b[1] - a[1])[0][0];
    const reasonMap: Record<string, string> = {
      "감동형": "하객 모두의 마음을 울리는 진심 어린 감동 무대를 원하시는 분께 최적화된 싱어를 추천했습니다.",
      "감성형": "잔잔하고 따뜻한 서정적 분위기를 선호하시는 분께 딱 맞는 싱어를 추천했습니다.",
      "가창력형": "압도적인 라이브 실력과 안정적인 가창력을 원하시는 분께 최적화된 싱어를 추천했습니다.",
      "뮤지컬형": "드라마틱하고 특별한 퍼포먼스로 예식을 차별화하고 싶은 분께 최적화된 싱어를 추천했습니다.",
      "차분형": "포근하고 따뜻한 분위기의 예식에 자연스럽게 어울리는 싱어를 추천했습니다.",
      "화려형": "세련되고 감각적인 예식 분위기에 완벽하게 어울리는 싱어를 추천했습니다.",
    };
    return reasonMap[top] ?? "고객님의 예식 스타일에 가장 잘 맞는 싱어를 추천했습니다.";
  };

  const calcResult = (ans: string[]) => {
    // 답변별 점수 집계
    const score: Record<string, number> = { "감동형": 0, "감성형": 0, "가창력형": 0, "뮤지컬형": 0, "차분형": 0, "화려형": 0 };
    ans.forEach((a) => { if (score[a] !== undefined) score[a]++; });

    // 싱어별 점수: SINGER_SCORE_MAP 기반으로 내적 계산 (등급 가중치 최소화)
    const gradeBonus: Record<string, number> = { premium: 0.05, best: 0.03, standard: 0.01 };
    const singerScores = SINGER_PROFILES.map((s) => {
      const map = SINGER_SCORE_MAP[s.name] ?? {};
      const raw = Object.entries(score).reduce((sum, [key, val]) => sum + (map[key] ?? 0) * val, 0);
      // 정규화: 최대 가능점수(각 항목 최고점×답변수)로 나누기
      const maxPossible = Object.values(map).reduce((a, b) => a + b, 0);
      const normalized = maxPossible > 0 ? raw / maxPossible : 0;
      return { singer: s, score: normalized + gradeBonus[s.grade] };
    });

    singerScores.sort((a, b) => {
      if (Math.abs(a.score - b.score) < 0.005) return Math.random() - 0.5;
      return b.score - a.score;
    });
    return singerScores.slice(0, 3).map((s) => s.singer);
  };

  const handleKakaoShare = () => {
    if (!result) return;
    const text = `🎤 내 결혼식에 어울리는 축가 싱어 추천 결과\n1순위: ${result[0].name} 싱어\n2순위: ${result[1].name} 싱어\n3순위: ${result[2].name} 싱어\n\n${resultReason}\n\n▶ 이너스뮤직 축가 싱어 보러가기\nhttps://www.inusmusic.kr`;
    // 카카오 앱스킴 또는 클립보드 복사 후 안내
    if (navigator.share) {
      navigator.share({ text });
    } else {
      navigator.clipboard.writeText(text).then(() => {
        alert("결과가 클립보드에 복사됐어요!\n카카오톡을 열어 붙여넣기 해주세요 😊");
      }).catch(() => {
        alert(text);
      });
    }
  };

  const handleAnswer = (value: string) => {
    const newAnswers = [...answers, value];
    if (currentQ < FINDER_QUESTIONS.length - 1) {
      setAnswers(newAnswers);
      setCurrentQ(currentQ + 1);
    } else {
      const res = calcResult(newAnswers);
      const reason = buildReason(newAnswers);
      setResult(res);
      setResultReason(reason);
      setStep("result");
      try {
        sessionStorage.setItem("singerFinder_result", JSON.stringify(res.map(s => s.name)));
        sessionStorage.setItem("singerFinder_step", "result");
        sessionStorage.setItem("singerFinder_open", "1");
        sessionStorage.setItem("singerFinder_reason", reason);
      } catch {}
    }
  };

  const reset = () => {
    setStep("quiz");
    setCurrentQ(0);
    setAnswers([]);
    setResult(null);
    setResultReason("");
    try {
      sessionStorage.removeItem("singerFinder_result");
      sessionStorage.removeItem("singerFinder_step");
      sessionStorage.removeItem("singerFinder_open");
      sessionStorage.removeItem("singerFinder_reason");
    } catch {}
  };

  const handleOpen = () => {
    reset();
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
    try { sessionStorage.removeItem("singerFinder_open"); } catch {}
  };

  const gradeStyle = (grade: string) => {
    if (grade === "premium") return { bg: "linear-gradient(135deg, #C9973A 0%, #E8C56A 50%, #C9973A 100%)", color: "#fff", label: "PREMIUM" };
    if (grade === "best") return { bg: MINT, color: "#fff", label: "BEST" };
    return { bg: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.85)", label: "STANDARD" };
  };

  return (
    <>
      {/* 검색창 스타일 버튼 */}
      <div className="flex justify-center mb-10 md:mb-14">
        <button
          onClick={handleOpen}
          className="flex items-center gap-3 px-7 py-4 rounded-2xl border-2 transition-all duration-300 hover:scale-[1.02] hover:shadow-2xl group"
          style={{
            backgroundColor: "rgba(91,188,180,0.07)",
            borderColor: MINT,
            boxShadow: `0 0 24px ${MINT}33`,
            minWidth: "300px",
            maxWidth: "480px",
            width: "100%",
          }}
        >
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke={MINT} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round" className="flex-shrink-0">
            <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
          </svg>
          <span
            className="text-base font-medium tracking-wide group-hover:opacity-100 transition-opacity"
            style={{ color: MINT, fontFamily: "'Noto Sans KR', sans-serif" }}
          >
            내 결혼식에 어울리는 축가 싱어 찾기
          </span>
        </button>
      </div>

      {/* 모달 */}
      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: "rgba(0,0,0,0.80)", backdropFilter: "blur(8px)" }}
            onClick={handleClose}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 24 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 24 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full rounded-2xl overflow-hidden"
              style={{ backgroundColor: DARK_CARD, maxWidth: "560px", maxHeight: "90vh", overflowY: "auto" }}
              onClick={(e) => e.stopPropagation()}
            >
              {/* 헤더 */}
              <div className="px-6 pt-6 pb-4 border-b" style={{ borderColor: "rgba(255,255,255,0.08)" }}>
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke={MINT} strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <circle cx="11" cy="11" r="8"/><path d="m21 21-4.35-4.35"/>
                    </svg>
                    <span className="text-sm font-semibold" style={{ color: MINT }}>축가 싱어 찾기</span>
                  </div>
                  <button
                    onClick={handleClose}
                    className="w-7 h-7 rounded-full flex items-center justify-center transition-all"
                    style={{ backgroundColor: "rgba(255,255,255,0.08)", color: "rgba(255,255,255,0.5)" }}
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>
              </div>

              <div className="p-6">
                <AnimatePresence mode="wait">
                  {/* ── QUIZ ── */}
                  {step === "quiz" && (
                    <motion.div
                      key={`q-${currentQ}`}
                      initial={{ opacity: 0, x: 30 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -30 }}
                      transition={{ duration: 0.3 }}
                    >
                      {/* 진행 바 */}
                      <div className="flex items-center gap-3 mb-6">
                        <div className="flex-1 h-1 rounded-full overflow-hidden" style={{ backgroundColor: "rgba(255,255,255,0.08)" }}>
                          <div
                            className="h-full rounded-full transition-all duration-500"
                            style={{ width: `${((currentQ + 1) / FINDER_QUESTIONS.length) * 100}%`, backgroundColor: MINT }}
                          />
                        </div>
                        <span className="text-[11px] whitespace-nowrap" style={{ color: "rgba(255,255,255,0.35)" }}>
                          {currentQ + 1} / {FINDER_QUESTIONS.length}
                        </span>
                      </div>

                      <p className="text-[10px] tracking-[0.2em] uppercase mb-3" style={{ color: MINT }}>Q{currentQ + 1}</p>
                      <h3 className="text-lg md:text-xl font-bold text-white mb-6" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                        {FINDER_QUESTIONS[currentQ].question}
                      </h3>

                      <div className="grid grid-cols-1 gap-2.5">
                        {FINDER_QUESTIONS[currentQ].options.map((opt, i) => (
                          <motion.button
                            key={opt.value + i}
                            initial={{ opacity: 0, y: 8 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: i * 0.06 }}
                            onClick={() => handleAnswer(opt.value)}
                            className="text-left px-4 py-3.5 rounded-xl border text-sm transition-all duration-200"
                            style={{ backgroundColor: "rgba(255,255,255,0.04)", borderColor: "rgba(255,255,255,0.1)", color: "rgba(255,255,255,0.75)" }}
                            onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = `${MINT}18`; e.currentTarget.style.borderColor = MINT; e.currentTarget.style.color = "#fff"; }}
                            onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "rgba(255,255,255,0.04)"; e.currentTarget.style.borderColor = "rgba(255,255,255,0.1)"; e.currentTarget.style.color = "rgba(255,255,255,0.75)"; }}
                          >
                            <span className="text-xs mr-2 font-semibold" style={{ color: MINT }}>{String.fromCharCode(65 + i)}.</span>
                            {opt.label}
                          </motion.button>
                        ))}
                      </div>

                      {currentQ > 0 && (
                        <button
                          onClick={() => { setCurrentQ(currentQ - 1); setAnswers(answers.slice(0, -1)); }}
                          className="mt-4 text-xs transition-colors"
                          style={{ color: "rgba(255,255,255,0.25)" }}
                          onMouseEnter={(e) => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.6)"; }}
                          onMouseLeave={(e) => { (e.target as HTMLElement).style.color = "rgba(255,255,255,0.25)"; }}
                        >
                          ← 이전으로
                        </button>
                      )}
                    </motion.div>
                  )}

                  {/* ── RESULT ── */}
                  {step === "result" && result && (
                    <motion.div
                      key="result"
                      initial={{ opacity: 0, y: 20 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0 }}
                      transition={{ duration: 0.4 }}
                    >
                      <div className="text-center mb-5">
                        <div
                          className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs mb-3"
                          style={{ backgroundColor: `${MINT}22`, color: MINT }}
                        >
                          <Sparkles className="w-3.5 h-3.5" />
                          추천 결과
                        </div>
                        <h3 className="text-lg font-bold text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                          고객님 예식에 어울리는 싱어입니다
                        </h3>
                      </div>

                      {/* 추천 이유 박스 */}
                      {resultReason && (
                        <div
                          className="rounded-xl px-4 py-3 mb-5 text-xs leading-relaxed text-center"
                          style={{ backgroundColor: `${MINT}12`, border: `1px solid ${MINT}33`, color: "rgba(255,255,255,0.7)" }}
                        >
                          <span style={{ color: MINT, fontWeight: 600 }}>✦ 추천 이유  </span>
                          {resultReason}
                        </div>
                      )}

                      <div className="grid grid-cols-3 gap-3 mb-6">
                        {result.map((singer, i) => {
                          const gs = gradeStyle(singer.grade);
                          const rankLabels = ["1순위", "2순위", "3순위"];
                          const rankColors = [MINT, "#A8D8D4", "rgba(255,255,255,0.35)"];
                          const rankBorders = [`1.5px solid ${MINT}`, `1.5px solid rgba(91,188,180,0.4)`, "1.5px solid rgba(255,255,255,0.08)"];
                          return (
                            <motion.div
                              key={singer.name}
                              initial={{ opacity: 0, y: 16 }}
                              animate={{ opacity: 1, y: 0 }}
                              transition={{ delay: i * 0.1 }}
                              className="rounded-xl overflow-hidden flex flex-col"
                              style={{ backgroundColor: "rgba(255,255,255,0.04)", border: rankBorders[i] }}
                            >
                              {/* 순위 배지 */}
                              <div
                                className="flex items-center justify-center gap-1 py-1.5 text-[10px] font-bold tracking-wider"
                                style={{ backgroundColor: i === 0 ? `${MINT}22` : "rgba(255,255,255,0.03)", color: rankColors[i] }}
                              >
                                {i === 0 && <Star className="w-2.5 h-2.5" fill={MINT} />}
                                {rankLabels[i]}
                              </div>
                              <div className="relative aspect-[3/4] overflow-hidden">
                                <img loading="lazy" decoding="async" src={singer.image} alt={singer.name} className="w-full h-full object-cover" />
                                <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />
                                <span className="absolute top-2 right-2 px-1.5 py-0.5 rounded text-[8px] font-bold" style={{ background: gs.bg, color: gs.color }}>
                                  {gs.label}
                                </span>
                                <div className="absolute bottom-0 left-0 right-0 p-2">
                                  <p className="text-white font-bold text-sm" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{singer.name}</p>
                                  <p className="text-white/50 text-[10px]">{singer.career}</p>
                                </div>
                              </div>
                              <div className="p-2 flex flex-col flex-1">
                                <div className="flex flex-wrap gap-1 mb-2">
                                  {singer.styles.map((st) => (
                                    <span key={st} className="text-[8px] px-1.5 py-0.5 rounded-full" style={{ backgroundColor: `${MINT}18`, color: MINT }}>{FILTER_ABBR[st] ?? st}</span>
                                  ))}
                                </div>
                                <button
                                  onClick={() => setProfileModal(singer)}
                                  className="flex items-center justify-center gap-1 w-full py-1.5 rounded-lg text-[11px] text-white font-medium transition-all hover:opacity-90 mt-auto"
                                  style={{ backgroundColor: i === 0 ? MINT : "rgba(91,188,180,0.5)" }}
                                >
                                  프로필 보기
                                </button>
                              </div>
                            </motion.div>
                          );
                        })}
                      </div>

                      <div className="flex flex-col sm:flex-row gap-2.5 justify-center">
                        <button
                          onClick={reset}
                          className="px-5 py-2.5 rounded-xl text-sm border transition-all"
                          style={{ borderColor: "rgba(255,255,255,0.15)", color: "rgba(255,255,255,0.5)" }}
                        >
                          다시 테스트하기
                        </button>
                        <button
                          onClick={handleKakaoShare}
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[#3A1D1D] text-sm rounded-xl font-semibold transition-all hover:opacity-90"
                          style={{ backgroundColor: "#FEE500" }}
                        >
                          <svg width="16" height="16" viewBox="0 0 24 24" fill="#3A1D1D">
                            <path d="M12 3C6.477 3 2 6.477 2 10.909c0 2.91 1.696 5.467 4.273 6.988L5.09 21l4.393-2.618C10.266 18.572 11.126 18.727 12 18.727c5.523 0 10-3.477 10-7.818C22 6.477 17.523 3 12 3z"/>
                          </svg>
                          카카오톡 공유
                        </button>
                        <a
                          href={LINKS.kakao}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 px-5 py-2.5 text-white text-sm rounded-xl transition-all hover:opacity-90"
                          style={{ backgroundColor: MINT }}
                        >
                          <MessageSquare className="w-4 h-4" />
                          카카오로 상담하기
                        </a>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ── 프로필 모달 (싱어 선택 섹션과 동일한 패턴) ── */}
      <AnimatePresence>
        {profileModal && (
          <motion.div
            key="profile-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
            onClick={() => setProfileModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full overflow-hidden rounded-2xl"
              style={{ backgroundColor: DARK_CARD, maxHeight: '90vh', overflowY: 'auto', maxWidth: profileModal.videoId ? '560px' : '672px' }}
              onClick={(e) => e.stopPropagation()}
            >
              {profileModal.videoId ? (
                /* 영상 모달: 영상 상단 + 정보 하단 */
                <div className="flex flex-col">
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                      key={profileModal.videoId}
                      src={`https://www.youtube.com/embed/${profileModal.videoId}?autoplay=1&mute=0&rel=0&modestbranding=1&enablejsapi=1`}
                      title={`${profileModal.name} 축가 영상`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                      style={{ border: 'none' }}
                    />
                  </div>
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase mb-1" style={{ color: MINT }}>SINGER PROFILE</p>
                        <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                          {profileModal.name}
                        </h3>
                        <p className="text-sm font-medium mt-0.5" style={{ color: MINT }}>{profileModal.career}</p>
                      </div>
                      <span
                        className="flex-shrink-0 px-2.5 py-1 text-[10px] font-bold rounded-lg mt-1"
                        style={{
                          backgroundColor: profileModal.grade === 'premium' ? '#D4A853' : profileModal.grade === 'best' ? MINT : 'rgba(255,255,255,0.15)',
                          color: profileModal.grade === 'standard' ? 'rgba(255,255,255,0.85)' : '#fff',
                        }}
                      >
                        {profileModal.grade === 'premium' ? 'PREMIUM' : profileModal.grade === 'best' ? 'BEST' : 'STANDARD'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {profileModal.styles.map((st) => (
                        <span key={st} className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(91,188,180,0.15)', color: MINT, border: `1px solid ${MINT}44` }}>
                          {FILTER_ABBR[st] ?? st}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed">{profileModal.desc}</p>
                    <a
                      href={profileModal.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm text-white rounded-lg transition-all hover:opacity-90 w-fit"
                      style={{ backgroundColor: MINT }}
                    >
                      프로필 보기
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ) : (
                /* 사진 모달: 이미지 + 정보 가로 레이아웃 */
                <div className="flex flex-col md:flex-row">
                  <div className="relative w-full md:w-5/12 aspect-[3/4] md:aspect-auto md:min-h-[420px] overflow-hidden flex-shrink-0">
                    <img loading="lazy" decoding="async"
                      src={profileModal.image}
                      alt={profileModal.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    {profileModal.grade && (
                      <span
                        className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold rounded-lg shadow-lg"
                        style={{
                          backgroundColor: profileModal.grade === 'premium' ? '#D4A853' : profileModal.grade === 'best' ? MINT : 'rgba(255,255,255,0.9)',
                          color: profileModal.grade === 'standard' ? '#333' : '#fff',
                        }}
                      >
                        {profileModal.grade === 'premium' ? 'PREMIUM' : profileModal.grade === 'best' ? 'BEST' : 'STANDARD'}
                      </span>
                    )}
                  </div>
                  <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-center overflow-y-auto">
                    <p className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: MINT }}>SINGER PROFILE</p>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {profileModal.name}
                    </h3>
                    <p className="text-sm md:text-base font-medium mb-4" style={{ color: MINT }}>{profileModal.career}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {profileModal.styles.map((st) => (
                        <span key={st} className="text-[10px] px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(91,188,180,0.15)', color: MINT, border: `1px solid ${MINT}44` }}>
                          {FILTER_ABBR[st] ?? st}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">{profileModal.desc}</p>
                    <a
                      href={profileModal.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-sm text-white rounded-lg transition-all hover:opacity-90 w-fit"
                      style={{ backgroundColor: MINT }}
                    >
                      프로필 보기
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
              {/* 닫기 버튼 */}
              <button
                onClick={() => setProfileModal(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: 'rgba(255,255,255,0.7)' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.8)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

/* ─── Singer Grid (그리드 카드 + 상세 프로필 패널) ─── */
function SingerStyleFilter() {
  const [activeStyle, setActiveStyle] = useState("전체");
  const [selectedSinger, setSelectedSinger] = useState<typeof SINGER_PROFILES[0] | null>(null);
  const [playing, setPlaying] = useState<string | null>(null);
  const [justFinished, setJustFinished] = useState<string | null>(null);
  const audioRef = useRef<HTMLAudioElement | null>(null);
  const bannerTimer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => {
    return () => {
      audioRef.current?.pause();
      audioRef.current = null;
      if (bannerTimer.current) clearTimeout(bannerTimer.current);
    };
  }, []);

  const stopAudio = () => {
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
      audioRef.current = null;
    }
    setPlaying(null);
  };

  // 모달을 열 때는 항상 mp3를 먼저 정지 (유튜브 autoplay와 소리 겹침 방지)
  const openModal = (singer: typeof SINGER_PROFILES[0]) => {
    stopAudio();
    if (bannerTimer.current) clearTimeout(bannerTimer.current);
    setJustFinished(null);
    setSelectedSinger(selectedSinger?.name === singer.name ? null : singer);
  };

  const togglePlay = (name: string, src: string) => {
    if (bannerTimer.current) clearTimeout(bannerTimer.current);
    setJustFinished(null);
    if (playing === name) {
      stopAudio();
      return;
    }
    if (audioRef.current) {
      audioRef.current.pause();
      audioRef.current.currentTime = 0;
    }
    const audio = new Audio(src);
    audio.play().catch(() => {});
    audio.onended = () => {
      setPlaying(null);
      setJustFinished(name);
      bannerTimer.current = setTimeout(() => setJustFinished(null), 9000);
    };
    audioRef.current = audio;
    setPlaying(name);
  };

  const filtered = activeStyle === "전체"
    ? SINGER_PROFILES
    : SINGER_PROFILES.filter((s) => s.styles.includes(activeStyle));

  // 필터 앞글자 매핑
  const FILTER_ABBR: Record<string, string> = {
    "전체": "전체",
    "감동형": "감동",
    "감성형": "감성",
    "가창력형": "가창",
    "뮤지컬형": "뮤지컬",
  };

  // 등급 스타일
  const gradeStyle = (grade: string) => {
    if (grade === 'premium') return { bg: 'linear-gradient(135deg, #C9973A 0%, #E8C56A 50%, #C9973A 100%)', color: '#fff', label: 'P' };
    if (grade === 'best') return { bg: MINT, color: '#fff', label: 'B' };
    return { bg: 'rgba(255,255,255,0.15)', color: 'rgba(255,255,255,0.85)', label: 'S' };
  };

  return (
    <div>
      {/* 필터 배지 — 오른쪽 정렬 */}
      <div className="flex justify-end items-center gap-1.5 mb-8">
        <span className="text-white/30 text-xs mr-1 tracking-wider">FILTER</span>
        {SINGER_STYLE_FILTERS.map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveStyle(f.key)}
            className="transition-all duration-200 font-semibold tracking-wider"
            style={{
              fontSize: '10px',
              padding: '4px 10px',
              borderRadius: '20px',
              backgroundColor: activeStyle === f.key ? MINT : 'rgba(255,255,255,0.07)',
              color: activeStyle === f.key ? '#fff' : 'rgba(255,255,255,0.45)',
              border: activeStyle === f.key ? `1.5px solid ${MINT}` : '1.5px solid rgba(255,255,255,0.1)',
              letterSpacing: '0.08em',
              boxShadow: activeStyle === f.key ? `0 0 12px ${MINT}55` : 'none',
            }}
          >
            {FILTER_ABBR[f.key] ?? f.key}
          </button>
        ))}
      </div>

      {/* 필터 설명 리스트 */}
      <div className="flex flex-wrap justify-end gap-x-4 gap-y-1 mb-6 -mt-4">
        {SINGER_STYLE_FILTERS.filter((f) => f.desc).map((f) => (
          <button
            key={f.key}
            onClick={() => setActiveStyle(f.key)}
            className="flex items-center gap-1.5 text-xs transition-all duration-200"
            style={{ color: activeStyle === f.key ? MINT : 'rgba(255,255,255,0.3)' }}
          >
            <span
              className="inline-block w-1.5 h-1.5 rounded-full flex-shrink-0"
              style={{ backgroundColor: activeStyle === f.key ? MINT : 'rgba(255,255,255,0.2)' }}
            />
            <span style={{ fontWeight: activeStyle === f.key ? 600 : 400 }}>
              {FILTER_ABBR[f.key] ?? f.key}
            </span>
            <span style={{ color: activeStyle === f.key ? 'rgba(91,188,180,0.8)' : 'rgba(255,255,255,0.2)' }}>
              {f.desc}
            </span>
          </button>
        ))}
      </div>

      {/* 싱어 그리드 */}
      <AnimatePresence mode="wait">
        <motion.div
          key={activeStyle}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-3 md:gap-4"
        >
          {filtered.map((singer, i) => {
            const gs = gradeStyle(singer.grade);
            return (
              <motion.button
                key={singer.name}
                initial={{ opacity: 0, y: 16 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.35, delay: i * 0.05 }}
                onClick={() => openModal(singer)}
                className="relative group rounded-xl overflow-hidden text-left transition-all duration-300"
                style={{
                  backgroundColor: DARK_CARD,
                  border: selectedSinger?.name === singer.name ? `1.5px solid ${MINT}` : '1.5px solid rgba(255,255,255,0.07)',
                  boxShadow: selectedSinger?.name === singer.name ? `0 0 20px ${MINT}33` : 'none',
                }}
              >
                {/* 사진 */}
                <div className="relative aspect-[3/4] overflow-hidden">
                  <img loading="lazy" decoding="async"
                    src={singer.image}
                    alt={singer.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  {/* 등급 배지 — 오른쪽 상단 */}
                  <span
                    className="absolute top-2 right-2 w-6 h-6 flex items-center justify-center rounded-full text-[10px] font-bold shadow-lg"
                    style={{
                      background: gs.bg,
                      color: gs.color,
                      boxShadow: singer.grade === 'premium' ? '0 2px 8px rgba(201,151,58,0.5)' : singer.grade === 'best' ? `0 2px 8px ${MINT}66` : 'none',
                    }}
                  >
                    {gs.label}
                  </span>
                  {/* 이름 */}
                  <div className="absolute bottom-0 left-0 right-0 p-3">
                    <p className="text-white font-bold text-sm leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {singer.name}
                    </p>
                    <p className="text-white/50 text-[10px] mt-0.5">{singer.career}</p>
                  </div>
                </div>
                {/* 스타일 태그 */}
                <div className="px-2.5 pt-2 flex flex-wrap gap-1">
                  {singer.styles.map((st) => (
                    <span key={st} className="text-[9px] px-1.5 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(91,188,180,0.12)', color: MINT }}>
                      {FILTER_ABBR[st] ?? st}
                    </span>
                  ))}
                </div>
                {/* 목소리 듣기 + 영상 보기 (2개 나란히) */}
                <div className="px-2.5 pb-2.5 pt-2">
                  <div className="flex items-stretch gap-1.5">
                    {singer.audioFile && (
                      <span
                        role="button"
                        tabIndex={0}
                        onClick={(e) => { e.stopPropagation(); togglePlay(singer.name, singer.audioFile!); }}
                        onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); e.preventDefault(); togglePlay(singer.name, singer.audioFile!); } }}
                        className="flex items-center justify-center gap-1 flex-1 basis-0 min-w-0 rounded-md py-[9px] text-[10.5px] font-semibold transition-all duration-300 cursor-pointer select-none"
                        style={playing === singer.name
                          ? { background: MINT, color: '#0d0d0d', border: `1px solid ${MINT}` }
                          : { background: 'rgba(91,188,180,0.10)', color: MINT, border: '1px solid rgba(91,188,180,0.4)' }}
                      >
                        {playing === singer.name ? <Pause size={11} /> : <Play size={11} />}
                        <span className="truncate">{playing === singer.name ? '재생 중' : '목소리 듣기'}</span>
                        {playing === singer.name && <Volume2 size={11} className="animate-pulse flex-shrink-0" />}
                      </span>
                    )}
                    <span
                      role="button"
                      tabIndex={0}
                      onClick={(e) => { e.stopPropagation(); openModal(singer); }}
                      onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); e.preventDefault(); openModal(singer); } }}
                      className="flex items-center justify-center gap-1 flex-1 basis-0 min-w-0 rounded-md py-[9px] text-[10.5px] font-semibold transition-all duration-300 cursor-pointer select-none"
                      style={{ background: 'rgba(255,255,255,0.06)', color: 'rgba(255,255,255,0.8)', border: '1px solid rgba(255,255,255,0.18)' }}
                    >
                      <Play size={11} className="flex-shrink-0" />
                      <span className="truncate">영상 보기</span>
                    </span>
                  </div>

                  {/* 재생 종료 직후 다음 단계 유도 배너 */}
                  <AnimatePresence>
                    {justFinished === singer.name && (
                      <motion.span
                        initial={{ opacity: 0, height: 0, marginTop: 0 }}
                        animate={{ opacity: 1, height: 'auto', marginTop: 6 }}
                        exit={{ opacity: 0, height: 0, marginTop: 0 }}
                        transition={{ duration: 0.25 }}
                        className="block overflow-hidden"
                      >
                        <span
                          role="button"
                          tabIndex={0}
                          onClick={(e) => { e.stopPropagation(); openModal(singer); }}
                          onKeyDown={(e) => { if (e.key === 'Enter' || e.key === ' ') { e.stopPropagation(); e.preventDefault(); openModal(singer); } }}
                          className="flex flex-col items-center gap-0.5 w-full rounded-md px-2 py-2 cursor-pointer select-none transition-all"
                          style={{ background: `${MINT}1f`, border: `1px solid ${MINT}66` }}
                        >
                          <span className="text-[10px] leading-tight text-white/75">이 목소리 마음에 드세요?</span>
                          <span className="flex items-center gap-1 text-[11px] font-bold leading-tight" style={{ color: MINT }}>
                            축가 영상 보기 <ChevronRight size={11} />
                          </span>
                        </span>
                      </motion.span>
                    )}
                  </AnimatePresence>
                </div>
              </motion.button>
            );
          })}
        </motion.div>
      </AnimatePresence>

      {/* 싱어 프로필 모달 */}
      <AnimatePresence>
        {selectedSinger && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-50 flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
            onClick={() => setSelectedSinger(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full overflow-hidden rounded-2xl"
              style={{ backgroundColor: DARK_CARD, maxHeight: '90vh', overflowY: 'auto', maxWidth: selectedSinger.videoId ? '560px' : '672px' }}
              onClick={(e) => e.stopPropagation()}
            >
              {selectedSinger.videoId ? (
                /* 영상 모달: 세로 레이아웃 (영상 상단 + 정보 하단) */
                <div className="flex flex-col">
                  {/* 16:9 영상 영역 */}
                  <div className="relative w-full" style={{ paddingBottom: '56.25%' }}>
                    <iframe
                      src={`https://www.youtube.com/embed/${selectedSinger.videoId}?autoplay=1&mute=0&rel=0&modestbranding=1`}
                      title={`${selectedSinger.name} 축가 영상`}
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                      className="absolute inset-0 w-full h-full"
                      style={{ border: 'none' }}
                    />
                  </div>
                  {/* 정보 영역 */}
                  <div className="p-5 flex flex-col gap-3">
                    <div className="flex items-start justify-between gap-3">
                      <div>
                        <p className="text-[10px] tracking-[0.2em] uppercase mb-1" style={{ color: MINT }}>SINGER PROFILE</p>
                        <h3 className="text-2xl font-bold text-white" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                          {selectedSinger.name}
                        </h3>
                        <p className="text-sm font-medium mt-0.5" style={{ color: MINT }}>{selectedSinger.career}</p>
                      </div>
                      <span
                        className="flex-shrink-0 px-2.5 py-1 text-[10px] font-bold rounded-lg mt-1"
                        style={{
                          backgroundColor: selectedSinger.grade === 'premium' ? '#D4A853' : selectedSinger.grade === 'best' ? MINT : 'rgba(255,255,255,0.15)',
                          color: selectedSinger.grade === 'standard' ? 'rgba(255,255,255,0.85)' : '#fff',
                        }}
                      >
                        {selectedSinger.grade === 'premium' ? 'PREMIUM' : selectedSinger.grade === 'best' ? 'BEST' : 'STANDARD'}
                      </span>
                    </div>
                    <div className="flex flex-wrap gap-1.5">
                      {selectedSinger.styles.map((st) => (
                        <span key={st} className="text-[10px] px-2 py-0.5 rounded-full" style={{ backgroundColor: 'rgba(91,188,180,0.15)', color: MINT, border: `1px solid ${MINT}44` }}>
                          {FILTER_ABBR[st] ?? st}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/60 text-sm leading-relaxed">{selectedSinger.desc}</p>
                    <a
                      href={selectedSinger.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 text-sm text-white rounded-lg transition-all hover:opacity-90 w-fit"
                      style={{ backgroundColor: MINT }}
                    >
                      프로필 보기
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              ) : (
                /* 사진 모달: 기존 가로 레이아웃 */
                <div className="flex flex-col md:flex-row">
                  <div className="relative w-full md:w-5/12 aspect-[3/4] md:aspect-auto md:min-h-[420px] overflow-hidden flex-shrink-0">
                    <img loading="lazy" decoding="async"
                      src={selectedSinger.image}
                      alt={selectedSinger.name}
                      className="absolute inset-0 w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
                    {selectedSinger.grade && (
                      <span
                        className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold rounded-lg shadow-lg"
                        style={{
                          backgroundColor: selectedSinger.grade === 'premium' ? '#D4A853' : selectedSinger.grade === 'best' ? MINT : 'rgba(255,255,255,0.9)',
                          color: selectedSinger.grade === 'standard' ? '#333' : '#fff',
                        }}
                      >
                        {selectedSinger.grade === 'premium' ? 'PREMIUM' : selectedSinger.grade === 'best' ? 'BEST' : 'STANDARD'}
                      </span>
                    )}
                  </div>
                  <div className="w-full md:w-7/12 p-6 md:p-8 flex flex-col justify-center overflow-y-auto">
                    <p className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: MINT }}>SINGER PROFILE</p>
                    <h3 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                      {selectedSinger.name}
                    </h3>
                    <p className="text-sm md:text-base font-medium mb-4" style={{ color: MINT }}>{selectedSinger.career}</p>
                    <div className="flex flex-wrap gap-1.5 mb-4">
                      {selectedSinger.styles.map((st) => (
                        <span key={st} className="text-[10px] px-2 py-1 rounded-full" style={{ backgroundColor: 'rgba(91,188,180,0.15)', color: MINT, border: `1px solid ${MINT}44` }}>
                          {FILTER_ABBR[st] ?? st}
                        </span>
                      ))}
                    </div>
                    <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">{selectedSinger.desc}</p>
                    <a
                      href={selectedSinger.profileUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-6 py-2.5 text-sm text-white rounded-lg transition-all hover:opacity-90 w-fit"
                      style={{ backgroundColor: MINT }}
                    >
                      프로필 보기
                      <ExternalLink className="w-4 h-4" />
                    </a>
                  </div>
                </div>
              )}
              {/* 닫기 버튼 */}
              <button
                onClick={() => setSelectedSinger(null)}
                className="absolute top-3 right-3 w-8 h-8 rounded-full flex items-center justify-center transition-all"
                style={{ backgroundColor: 'rgba(0,0,0,0.5)', color: 'rgba(255,255,255,0.7)' }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.8)'; e.currentTarget.style.color = '#fff'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = 'rgba(0,0,0,0.5)'; e.currentTarget.style.color = 'rgba(255,255,255,0.7)'; }}
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

/* ─── Singer Slider (사회자 스타일 슬라이드) — 하위 호환용, 미사용 ─── */
function SingerSlider({ singers }: { singers: typeof SINGER_PROFILES }) {
  const [current, setCurrent] = useState(0);
  const touchStartX = useRef(0);

  const goTo = useCallback((idx: number) => {
    if (idx < 0) setCurrent(singers.length - 1);
    else if (idx >= singers.length) setCurrent(0);
    else setCurrent(idx);
  }, [singers.length]);

  const singer = singers[current];

  return (
    <div className="relative">
      <div className="relative overflow-hidden rounded-2xl" style={{ backgroundColor: DARK_CARD }}>
        <div className="flex flex-col md:flex-row">
          <div
            className="relative w-full md:w-1/2 aspect-[4/5] md:aspect-auto md:min-h-[500px] overflow-hidden"
            onTouchStart={(e) => { touchStartX.current = e.touches[0].clientX; }}
            onTouchEnd={(e) => {
              const diff = touchStartX.current - e.changedTouches[0].clientX;
              if (Math.abs(diff) > 50) { diff > 0 ? goTo(current + 1) : goTo(current - 1); }
            }}
          >
            <AnimatePresence mode="wait">
              {singer.image ? (
                <motion.img key={singer.image} src={singer.image} alt={singer.name} className="absolute inset-0 w-full h-full object-cover" initial={{ opacity: 0, scale: 1.05 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }} />
              ) : (
                <motion.div key="placeholder" className="absolute inset-0 w-full h-full flex items-center justify-center" style={{ backgroundColor: DARK_BG }} initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} transition={{ duration: 0.6 }}>
                  <div className="text-center"><Mic className="w-12 h-12 mx-auto mb-3" style={{ color: MINT }} /><p className="text-white/60 text-sm">{singer.name}</p></div>
                </motion.div>
              )}
            </AnimatePresence>
            {singer.grade && (
              <span className="absolute top-4 left-4 px-3 py-1.5 text-xs font-bold rounded-lg shadow-lg" style={{ backgroundColor: singer.grade === 'premium' ? '#D4A853' : singer.grade === 'best' ? MINT : 'rgba(255,255,255,0.9)', color: singer.grade === 'standard' ? '#333' : '#fff' }}>
                {singer.grade === 'premium' ? 'PREMIUM' : singer.grade === 'best' ? 'BEST' : 'STANDARD'}
              </span>
            )}
          </div>
          <div className="w-full md:w-1/2 p-6 md:p-10 flex flex-col justify-center">
            <AnimatePresence mode="wait">
              <motion.div key={singer.name} initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} transition={{ duration: 0.4 }}>
                <p className="text-xs tracking-[0.2em] uppercase mb-3" style={{ color: MINT }}>SINGER PROFILE</p>
                <h3 className="text-3xl md:text-4xl font-bold text-white mb-2" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>{singer.name}</h3>
                <p className="text-sm md:text-base font-medium mb-4" style={{ color: MINT }}>{singer.career}</p>
                <p className="text-white/60 text-sm md:text-base leading-relaxed mb-6">{singer.desc}</p>
                <a href={singer.profileUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-2 px-6 py-2.5 text-sm text-white rounded-lg transition-all hover:opacity-90" style={{ backgroundColor: MINT }}>프로필 보기<ExternalLink className="w-4 h-4" /></a>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>
      <button onClick={() => goTo(current - 1)} className="absolute top-1/2 -translate-y-1/2 left-2 md:-left-5 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-black/50 hover:bg-black/70 text-white transition-all z-10 backdrop-blur-sm"><ChevronLeft className="w-5 h-5 md:w-6 md:h-6" /></button>
      <button onClick={() => goTo(current + 1)} className="absolute top-1/2 -translate-y-1/2 right-2 md:-right-5 w-10 h-10 md:w-12 md:h-12 rounded-full flex items-center justify-center bg-black/50 hover:bg-black/70 text-white transition-all z-10 backdrop-blur-sm"><ChevronRight className="w-5 h-5 md:w-6 md:h-6" /></button>
      <div className="flex justify-center gap-2 mt-6">{singers.map((_, i) => (<button key={i} onClick={() => setCurrent(i)} className={`h-2 rounded-full transition-all duration-300 ${i === current ? "w-8" : "w-2 bg-white/30"}`} style={i === current ? { backgroundColor: MINT } : {}} />))}</div>
      <div className="flex justify-center gap-3 mt-5">{singers.map((s, i) => (<button key={i} onClick={() => setCurrent(i)} className={`w-12 h-12 md:w-14 md:h-14 rounded-full overflow-hidden border-2 transition-all duration-300 ${i === current ? "scale-110 shadow-lg" : "opacity-50 hover:opacity-80"}`} style={{ borderColor: i === current ? MINT : "transparent" }}><img loading="lazy" decoding="async" src={s.image} alt={s.name} className="w-full h-full object-cover" /></button>))}</div>
    </div>
  );
}

/* ─── Navigation ─── */
const SERVICE_DROPDOWN = [
  { label: "메인홈페이지", href: "https://www.inusmusic.com/" },
  { label: "결혼식사회", href: "https://inusmc.co.kr" },
  { label: "클래식연주", href: "https://www.inusclassic.kr" },
  { label: "재즈연주", href: "https://inusjazz.kr/" },
  { label: "뮤지컬웨딩", href: "https://www.inusmw.kr" },
  { label: "모바일청첩장", href: "https://inuscard.com/" },
  { label: "음원편집", href: "https://www.inusmusic.com/audio", isNew: true },
  { label: "식전영상제작", href: "https://www.inusmusic.com/prewedding-video", isNew: true },
  { label: "완성패키지", href: "https://www.inusmusic.com/package" },
];

function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [serviceOpen, setServiceOpen] = useState(false);
  const [mobileServiceOpen, setMobileServiceOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const handler = () => setScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handler);
    return () => window.removeEventListener("scroll", handler);
  }, []);

  // 드롭다운 외부 클릭 또는 스크롤 시 닫기
  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (dropdownRef.current && !dropdownRef.current.contains(e.target as Node)) {
        setServiceOpen(false);
      }
    };
    const handleScroll = () => setServiceOpen(false);
    document.addEventListener("mousedown", handleClickOutside);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => {
      document.removeEventListener("mousedown", handleClickOutside);
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const navItems = [
    { label: "메인", href: "#hero" },
    { label: "소개", href: "#trust" },
    { label: "싱어", href: "#singer-profiles" },
    { label: "영상", href: "#video" },
    { label: "후기", href: "#reviews" },
    { label: "견적", href: "#pricing" },
  ];

  return (
    <nav className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? "bg-white shadow-md" : "bg-transparent"}`}>
      <div className="container max-w-6xl mx-auto flex items-center justify-between h-16">
        <a href="#hero" className={`text-lg tracking-[0.3em] font-light ${scrolled ? "text-gray-900" : "text-white"}`} style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
          INUSMUSIC
        </a>
        <div className="hidden md:flex items-center gap-6">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              className={`text-sm transition-colors ${scrolled ? "text-gray-600 hover:text-gray-900" : "text-white/80 hover:text-white"}`}
            >
              {item.label}
            </a>
          ))}
          {/* 서비스 드롭다운 */}
          <div className="relative" ref={dropdownRef}>
            <button
              onClick={() => setServiceOpen((v) => !v)}
              className={`flex items-center gap-1 text-sm transition-colors ${scrolled ? "text-gray-600 hover:text-gray-900" : "text-white/80 hover:text-white"}`}
            >
              서비스
              <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${serviceOpen ? "rotate-180" : ""}`} />
            </button>
            <AnimatePresence>
              {serviceOpen && (
                <motion.div
                  initial={{ opacity: 0, y: -8, scale: 0.97 }}
                  animate={{ opacity: 1, y: 0, scale: 1 }}
                  exit={{ opacity: 0, y: -8, scale: 0.97 }}
                  transition={{ duration: 0.18, ease: "easeOut" }}
                  className="absolute top-full right-0 mt-2 w-44 bg-white rounded-xl shadow-xl border border-gray-100 overflow-hidden"
                >
                  {SERVICE_DROPDOWN.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => setServiceOpen(false)}
                      className="flex items-center gap-1.5 px-4 py-2.5 text-sm text-gray-700 hover:bg-gray-50 hover:text-gray-900 transition-colors"
                    >
                      {item.label}
                      {item.isNew && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-full text-white leading-none" style={{ backgroundColor: MINT }}>
                          NEW
                        </span>
                      )}
                    </a>
                  ))}
                </motion.div>
              )}
            </AnimatePresence>
          </div>
          <a
            href={LINKS.kakao}
            target="_blank"
            rel="noopener noreferrer"
            className="px-5 py-2 text-sm text-white rounded-lg transition-all duration-300 hover:opacity-90"
            style={{ backgroundColor: MINT }}
          >
            상담하기
          </a>
        </div>
        {/* Mobile menu button */}
        <button
          className="md:hidden flex flex-col gap-1.5 items-center justify-center w-10 h-10 rounded-full"
          style={{ backgroundColor: MINT }}
          onClick={() => setMobileOpen(!mobileOpen)}
        >
          <span className="w-5 h-0.5 bg-white transition-all" />
          <span className="w-5 h-0.5 bg-white transition-all" />
          <span className="w-5 h-0.5 bg-white transition-all" />
        </button>
      </div>
      {/* Mobile menu */}
      {mobileOpen && (
        <div className="md:hidden bg-white shadow-lg border-t">
          <div className="flex flex-col py-4">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="px-6 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                {item.label}
              </a>
            ))}
            {/* 모바일 서비스 드롭다운 */}
            <div>
              <button
                onClick={() => setMobileServiceOpen((v) => !v)}
                className="w-full flex items-center justify-between px-6 py-3 text-sm text-gray-700 hover:bg-gray-50"
              >
                서비스
                <ChevronDown className={`w-3.5 h-3.5 transition-transform duration-200 ${mobileServiceOpen ? "rotate-180" : ""}`} />
              </button>
              {mobileServiceOpen && (
                <div className="bg-gray-50 border-t border-gray-100">
                  {SERVICE_DROPDOWN.map((item) => (
                    <a
                      key={item.label}
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      onClick={() => { setMobileOpen(false); setMobileServiceOpen(false); }}
                      className="flex items-center gap-1.5 px-10 py-2.5 text-sm text-gray-600 hover:text-gray-900"
                    >
                      {item.label}
                      {item.isNew && (
                        <span className="px-1.5 py-0.5 text-[9px] font-bold rounded-full text-white leading-none" style={{ backgroundColor: MINT }}>
                          NEW
                        </span>
                      )}
                    </a>
                  ))}
                </div>
              )}
            </div>
            <a
              href={LINKS.kakao}
              target="_blank"
              rel="noopener noreferrer"
              className="mx-6 mt-3 px-5 py-2.5 text-sm text-white rounded-lg text-center"
              style={{ backgroundColor: MINT }}
            >
              상담하기
            </a>
          </div>
        </div>
      )}
    </nav>
  );
}

/* FloatingButtons 는 @/components/FloatingButtons 에서 import */

/* ─── Main Page ─── */
export default function Home() {
  const [gradeModal, setGradeModal] = useState<"premium" | "best" | "standard" | null>(null);
  return (
    <div className="svc-page min-h-screen">
      <Navbar />
      <FloatingButtonsNew />
      <QuickNav />
      <InusCardPopup />

      {/* ═══ HERO SECTION ═══ */}
      <section id="hero" className="relative h-screen min-h-[700px] overflow-hidden">
        <div className="absolute inset-0">
          <picture className="block w-full h-full">
            <source media="(max-width: 480px) and (orientation: portrait)" srcSet="/images/hero-banner-m.webp" />
            <img src={IMAGES.hero} alt="웨딩 축가 현장" fetchPriority="high" decoding="async" className="w-full h-full object-cover" />
          </picture>
          <div className="absolute inset-0 bg-gradient-to-b from-black/50 via-black/30 to-black/70" />
          <div className="absolute inset-0" style={{ background: "radial-gradient(ellipse 60% 55% at 50% 50%, rgba(0,0,0,0.28), transparent 75%)" }} />
        </div>
        <div className="relative z-10 h-full flex flex-col items-center justify-center text-center px-4">
          <motion.p
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
            className="text-sm tracking-[0.3em] text-white/60 mb-6 uppercase"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", textShadow: '0 1px 8px rgba(0,0,0,0.4)' }}
          >
            PREMIUM WEDDING VOCAL
          </motion.p>
          <motion.h1
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="text-[2.1rem] sm:text-4xl md:text-6xl lg:text-7xl font-bold text-white mb-6 leading-tight whitespace-nowrap"
            style={{ fontFamily: "'Playfair Display', Georgia, serif", textShadow: '0 2px 20px rgba(0,0,0,0.5), 0 4px 40px rgba(0,0,0,0.3)' }}
          >
            <span>한 곡의 <span style={{ color: MINT }}>축가</span>가,</span><br />
            예식의 온도를<br className="sm:hidden" /> 바꿉니다.
          </motion.h1>
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.4 }}
            className="text-lg md:text-xl text-white/80 mb-10 max-w-xl leading-relaxed tracking-wide font-light"
            style={{ textShadow: '0 2px 12px rgba(0,0,0,0.4), 0 1px 4px rgba(0,0,0,0.3)' }}
          >
            검증된 현역 보컬리스트가 전하는<br />
            <span className="font-medium text-white">완성도 높은 라이브 축가</span>
          </motion.p>
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, delay: 0.6 }}
            className="flex flex-col sm:flex-row items-center gap-4 w-full max-w-xs sm:max-w-none sm:w-auto mx-auto sm:mx-0"
          >
            <a
              href="#singer-profiles"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 text-white rounded-lg text-base font-medium transition-all duration-300 hover:opacity-90"
              style={{ backgroundColor: MINT }}
              onClick={(e) => {
                e.preventDefault();
                document.getElementById('singer-profiles')?.scrollIntoView({ behavior: 'smooth' });
              }}
            >
              <MessageSquare className="w-5 h-5" />
              싱어 선택하기
            </a>
            <a
              href="#trust"
              className="inline-flex items-center justify-center gap-2 w-full sm:w-auto px-8 py-3.5 border border-white/40 text-white rounded-lg text-base font-medium hover:bg-white/10 transition-all duration-300"
            >
              자세히 알아보기
            </a>
          </motion.div>
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.9 }}
            className="mt-6 sm:mt-8"
          >
            <HeroProof pricingHref="#pricing" />
          </motion.div>
          <motion.a
            href="#trust"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 1, delay: 1.2 }}
            className="absolute bottom-10 hidden flex-col items-center gap-2 text-white/50 hover:text-white/70 transition-colors"
          >
            <span className="text-xs tracking-[0.2em] uppercase">SCROLL</span>
            <ChevronDown className="w-5 h-5 animate-bounce" />
          </motion.a>
        </div>
      </section>

      {/* ═══ TRUST INDICATORS (Dark Section) ═══ */}
      <section id="trust" className="py-14 md:py-24" style={{ backgroundColor: DARK_BG }}>
        <div className="container max-w-5xl mx-auto px-5 md:px-4">
          <AnimatedSection>
            <SectionLabel en="SINCE 2015 · TRUSTED EXPERIENCE" />
            <div className="text-center mb-8 md:mb-12">
              <h2 className="text-2xl md:text-4xl font-bold text-white leading-snug md:leading-tight" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                검증된 웨딩 전문 브랜드,<br />
                <span style={{ color: MINT }}>이너스뮤직</span>입니다.
              </h2>
              <p className="text-white/60 text-xs md:text-sm mt-3 leading-relaxed">
                실용음악 전공 &amp; 현역 보컬리스트로 구성된<br className="md:hidden" /> 검증된 싱어와 함께합니다.
              </p>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.15}>
            <div className="grid grid-cols-3 gap-2 md:gap-4">
              {[
                { icon: Calendar, value: 0, displayText: "SINCE 2015", desc: "10년+ 웨딩 경험" },
                { icon: FileText, value: 5000, suffix: "+", desc: "누적 후기" },
                { icon: Users, value: 40000, suffix: "쌍+", desc: "누적 진행" },
              ].map((item, i) => (
                <div key={i} className="text-center px-2 py-5 md:p-6 rounded-xl border border-white/10" style={{ backgroundColor: DARK_CARD }}>
                  <item.icon className="w-4 h-4 md:w-5 md:h-5 mx-auto mb-2.5" style={{ color: MINT }} />
                  <p className="text-[15px] md:text-3xl font-bold mb-1.5" style={{ color: MINT, fontFamily: "'Playfair Display', Georgia, serif" }}>
                    {item.value > 0 ? (
                      <AnimatedCounter end={item.value} suffix={item.suffix} />
                    ) : (
                      item.displayText
                    )}
                  </p>
                  <p className="text-white/60 text-[10px] md:text-sm leading-tight">{item.desc}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <div className="flex flex-wrap justify-center gap-2 mt-6 md:mt-8">
              {["No-show 걱정 없는 인력 관리", "전속 계약 100% 책임 진행", "예비 싱어 상시 대기"].map((t) => (
                <span key={t} className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-[11px] md:text-xs" style={{ backgroundColor: `${MINT}14`, color: MINT, border: `1px solid ${MINT}33` }}>
                  <CheckCircle className="w-3 h-3" /> {t}
                </span>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ REAL REVIEWS (슬라이드 후기 - Light Section) ═══ */}
      <section id="reviews" className="py-16 md:py-28 bg-[#f8f6f3]">
        <div className="container max-w-4xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="REAL REVIEWS, REAL STORIES" />
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              실제 고객 후기
            </h2>
            <p className="text-gray-500 text-center text-xs md:text-sm mb-10 md:mb-12">
              실제 예식을 진행하신 신랑, 신부님의 카카오톡 후기입니다
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <ReviewSlider images={REVIEW_IMAGES} />
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="text-center mt-8 md:mt-10">
              <a
                href={LINKS.reviewAll}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 px-6 py-2.5 border-2 text-sm rounded-lg font-medium transition-all duration-300 hover:text-white visited:text-[#5BBCB4]"
                style={{ borderColor: MINT, color: MINT }}
                onMouseEnter={(e) => { e.currentTarget.style.backgroundColor = MINT; e.currentTarget.style.color = 'white'; }}
                onMouseLeave={(e) => { e.currentTarget.style.backgroundColor = "transparent"; e.currentTarget.style.color = MINT; }}
              >
                실제 고객 후기 전체보기
                <ExternalLink className="w-4 h-4" />
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ SINGER FINDER (내 결혼식에 어울리는 축가 싱어 찾기) ═══ */}
      {/* ═══ SINGER PROFILES (Dark Section - 슬라이드 형식) ═══ */}
      <section id="singer-profiles" className="py-16 md:py-28" style={{ backgroundColor: DARK_BG }}>
        <div className="container max-w-5xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="INUS MUSIC SINGERS" />
            <h2 className="text-2xl md:text-4xl font-bold text-white text-center mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              전문 싱어를 직접 선택하세요
            </h2>
            <p className="text-white/50 text-center text-xs md:text-sm mb-8 md:mb-10">
              이너스뮤직의 싱어를 소개합니다.
            </p>
            {/* 싱어 찾기 버튼 */}
            <SingerFinderButton />
          </AnimatedSection>

          {/* Style Filter Tabs */}
          <AnimatedSection delay={0.1}>
            <SingerStyleFilter />
          </AnimatedSection>

          {/* 등급별 싱어 목록 바로가기 (클릭 시 명단+선정기준 모달 → 블로그 이동) */}
          <AnimatedSection delay={0.3}>
            <div className="mt-10 md:mt-14 flex flex-wrap justify-center gap-2 md:gap-3">
              {[
                { label: "PREMIUM 싱어 목록", grade: "premium" as const, icon: Sparkles },
                { label: "BEST 싱어 목록", grade: "best" as const, icon: Award },
                { label: "STANDARD 싱어 목록", grade: "standard" as const, icon: Mic },
              ].map((item, i) => (
                <button
                  key={i}
                  onClick={() => setGradeModal(item.grade)}
                  className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/12 hover:border-white/30 transition-all duration-300 text-[11px] md:text-sm text-white/85"
                  style={{ backgroundColor: DARK_CARD }}
                >
                  <item.icon className="w-3.5 h-3.5" style={{ color: MINT }} />
                  {item.label}
                </button>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ VIDEO PORTFOLIO (Light Section) ═══ */}
      <section id="video" className="py-16 md:py-28 bg-[#f8f6f3]">
        <div className="container max-w-5xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="REAL WEDDING VOCAL" />
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              리얼 웨딩 축가 영상
            </h2>
            <p className="text-gray-500 text-center text-xs md:text-sm mb-10 md:mb-12">
              실제 본식에서 촬영된 영상으로 축가 스타일과 분위기를 직접 확인해 보세요
            </p>
          </AnimatedSection>

          {/* 4 Video Cards */}
          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6 mb-10 md:mb-12 md:max-w-3xl md:mx-auto">
              {VIDEOS.map((video, i) => (
                <a
                  key={i}
                  href={video.url}
                  aria-label={video.label}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block relative rounded-xl overflow-hidden group aspect-video bg-gray-100 shadow-sm hover:shadow-lg transition-all duration-500"
                >
                  <img loading="lazy" decoding="async"
                    src={`https://img.youtube.com/vi/${video.id}/hqdefault.jpg`}
                    alt={video.label}
                    className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
                    onError={(e) => {
                      const target = e.target as HTMLImageElement;
                      if (!target.dataset.fallback) {
                        target.dataset.fallback = '1';
                        target.src = `https://img.youtube.com/vi/${video.id}/0.jpg`;
                      }
                    }}
                  />
                  <div className="absolute inset-0 bg-black/30 group-hover:bg-black/20 transition-colors duration-300 flex items-center justify-center">
                    <div className="w-12 h-12 md:w-14 md:h-14 rounded-full flex items-center justify-center group-hover:scale-110 transition-transform duration-300 shadow-xl" style={{ backgroundColor: `${MINT}E6` }}>
                      <Play className="w-5 h-5 md:w-6 md:h-6 text-white ml-0.5" />
                    </div>
                  </div>
                </a>
              ))}
            </div>
          </AnimatedSection>

          {/* Song List with Links */}
          <AnimatedSection delay={0.2}>
            <div>
              <p className="text-center text-gray-700 text-base md:text-lg font-semibold tracking-wide mb-6">실황 축가 영상 더보기</p>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {SONGS.map((item, i) => (
                  <a
                    key={i}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-3 p-3 md:p-4 rounded-lg bg-white border border-gray-100 hover:shadow-md transition-all duration-300 group"
                  >
                    <div className="w-8 h-8 rounded-full flex items-center justify-center shrink-0" style={{ backgroundColor: `${MINT}15` }}>
                      <Play className="w-3.5 h-3.5" style={{ color: MINT }} />
                    </div>
                    <div>
                      <span className="text-sm font-medium text-gray-900">{item.artist}</span>
                      <span className="text-gray-400 text-sm ml-2">· {item.song}</span>
                    </div>
                  </a>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ PROCESS (Light Section) — 축가 진행 안내 ═══ */}
      <section id="process" className="py-16 md:py-28 bg-white">
        <div className="container max-w-5xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="PROCESS" />
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-10 md:mb-14" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              축가 진행 안내
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            {(() => {
              const steps = [
                { icon: Mic, num: "01", title: "싱어 선택", desc: "실제 목소리와 영상을 확인하고 원하는 싱어를 선택합니다." },
                { icon: Music, num: "02", title: "곡 상담", desc: "예식에 어울리는 축가 선곡과 MR 준비를 함께 진행합니다." },
                { icon: CheckCircle, num: "03", title: "최종 확인", desc: "예식 주간에 축가곡과 진행 순서를 다시 한번 확인합니다." },
                { icon: PartyPopper, num: "04", title: "예식 당일", desc: "사전 리허설을 거쳐 본식 축가를 진행합니다." },
              ];
              return (
                <>
                  {/* Desktop: 4-column */}
                  <div className="hidden md:grid grid-cols-4 gap-6 max-w-4xl mx-auto">
                    {steps.map((step, i) => (
                      <div key={step.num} className="relative text-center group">
                        {i < steps.length - 1 && (
                          <div className="absolute top-8 h-px" style={{ left: "calc(50% + 2.5rem)", right: "calc(-50% + 1rem)", backgroundColor: `${MINT}40` }} />
                        )}
                        <div className="relative w-16 h-16 mx-auto mb-5 rounded-full border flex items-center justify-center bg-white transition-colors duration-300" style={{ borderColor: `${MINT}55` }}>
                          <step.icon className="w-6 h-6" style={{ color: MINT }} strokeWidth={1.5} />
                        </div>
                        <p className="text-[11px] tracking-[0.2em] mb-1.5" style={{ color: MINT, fontFamily: "'Playfair Display', Georgia, serif" }}>{step.num}</p>
                        <p className="text-base font-semibold text-gray-900 mb-2">{step.title}</p>
                        <p className="text-sm text-gray-500 leading-relaxed break-keep px-1">{step.desc}</p>
                      </div>
                    ))}
                  </div>

                  {/* Mobile: vertical timeline */}
                  <div className="md:hidden max-w-sm mx-auto">
                    <div className="relative">
                      <div className="absolute left-[23px] top-6 bottom-6 w-px" style={{ background: `linear-gradient(to bottom, ${MINT}66, ${MINT}22)` }} />
                      <div>
                        {steps.map((step) => (
                          <div key={step.num} className="relative flex items-start gap-5 py-4">
                            <div className="relative z-10 shrink-0 w-12 h-12 rounded-full border flex items-center justify-center bg-white" style={{ borderColor: `${MINT}55` }}>
                              <step.icon className="w-5 h-5" style={{ color: MINT }} strokeWidth={1.5} />
                            </div>
                            <div className="flex-1 pt-0.5">
                              <div className="flex items-baseline gap-2 mb-1">
                                <span className="text-[11px] tracking-[0.15em]" style={{ color: MINT, fontFamily: "'Playfair Display', Georgia, serif" }}>{step.num}</span>
                                <p className="text-base font-semibold text-gray-900">{step.title}</p>
                              </div>
                              <p className="text-[13px] text-gray-500 leading-relaxed break-keep">{step.desc}</p>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </>
              );
            })()}
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ PRICING (Light Section) ═══ */}
      <section id="pricing" className="py-16 md:py-28 bg-[#f8f6f3]">
        <div className="container max-w-5xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="WEDDING VOCAL PRICING" />
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-10 md:mb-12" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              축가 가격 안내
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              {/* 지정 배정 */}
              <div className="p-6 md:p-8 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition-all duration-500">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">싱어 지정 배정</h3>
                <p className="text-xl md:text-2xl font-bold mb-4" style={{ color: MINT, fontFamily: "'Playfair Display', Georgia, serif" }}>
                  120,000원~180,000원
                </p>
                {/* 등급별 가격 */}
                <div className="space-y-2 mb-5 p-4 rounded-lg bg-gray-50">
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">프리미엄 등급</span>
                    <span className="font-semibold text-gray-900">180,000원</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">베스트 등급</span>
                    <span className="font-semibold text-gray-900">150,000원</span>
                  </div>
                  <div className="flex justify-between items-center text-sm">
                    <span className="text-gray-600">스탠다드 등급</span>
                    <span className="font-semibold text-gray-900">120,000원</span>
                  </div>
                </div>
                <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                    <span>원하는 싱어 직접 선택</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                    <span>축가 스타일 &amp; 영상 사전 확인</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                    <span>예식에 최적화된 맞춤형 설계</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                    <span>MR 준비 및 사전 리허설</span>
                  </li>
                </ul>
              </div>

              {/* 랜덤 배정 */}
              <div className="p-6 md:p-8 rounded-xl bg-white border border-gray-100 hover:shadow-lg transition-all duration-500">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-1">싱어 랜덤 배정</h3>
                <p className="text-xl md:text-2xl font-bold mb-6" style={{ color: MINT, fontFamily: "'Playfair Display', Georgia, serif" }}>
                  100,000원
                </p>
                <ul className="space-y-2 md:space-y-3 text-xs md:text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                    <span>검증된 싱어 중 1인 자동 배정</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                    <span>예식 전주 배정 안내</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                    <span>안정적인 라이브 진행</span>
                  </li>
                </ul>
              </div>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <p className="text-center text-gray-400 text-xs mt-6">
              ※ 모든 가격은 부가세 포함 금액입니다.
            </p>
            <div className="mt-10 sm:mt-12 mx-auto max-w-md">
              <div className="flex items-center justify-center gap-2 text-[#1a1a1a] text-sm sm:text-[15px] font-bold">
                <MapPin size={15} className="text-[#a8814f] flex-shrink-0" />
                출장비 안내
              </div>
              <p className="mt-1.5 text-center text-[#999] text-[11.5px] sm:text-xs">싱어 1인 기준 · 부가세 포함</p>
              <ul className="mt-4 rounded-lg bg-white border border-[#ece7e0] divide-y divide-[#f0ece7]">
                {[
                  { id: "seoul", label: "서울", fee: 0 },
                  { id: "gwangmyeong", label: "광명", fee: 10000 },
                  { id: "anyang", label: "안양·성남·야탑", fee: 20000 },
                  { id: "bundang", label: "분당·부천", fee: 30000 },
                  { id: "suwon", label: "의정부·수원·인천·용인", fee: 40000 },
                ].map((a) => (
                  <li key={a.id} className="flex items-center justify-between gap-4 px-4 sm:px-5 py-3 text-[13px] sm:text-sm">
                    <span className="text-[#555] break-keep">{a.label}</span>
                    <span className="text-[#1a1a1a] font-semibold whitespace-nowrap">
                      {a.fee === 0 ? "추가 비용 없음" : `${a.fee.toLocaleString("ko-KR")}원`}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-center text-[#888] text-[11.5px] sm:text-xs break-keep leading-relaxed">
                서울·경기·인천 외 지역은 진행하지 않습니다.
              </p>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ SONG LIST (Light Section - Accordion) ═══ */}
      <section className="py-16 md:py-24 bg-[#f8f6f3]">
        <div className="container max-w-4xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="SONG LIST" />
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-3" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              축가 곡 리스트
            </h2>
            <p className="text-gray-500 text-center text-xs md:text-sm mb-10 md:mb-12">
              아래 곡 외에도 원하시는 곡으로 진행할 수 있습니다.
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <Accordion type="single" collapsible className="space-y-3" onValueChange={(val) => {
              if (val) {
                setTimeout(() => {
                  const el = document.getElementById(`songlist-${val}`);
                  if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
                }, 150);
              }
            }}>
              <AccordionItem value="male-solo" id="songlist-male-solo" className="border rounded-xl bg-white px-5 md:px-6 shadow-sm scroll-mt-4">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-gray-900 hover:no-underline py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${MINT}15` }}>
                      <Mic className="w-4 h-4" style={{ color: MINT }} />
                    </div>
                    남자 솔로
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1.5 text-sm text-gray-600">
                    {[
                      "결혼해줘_임창정", "그대와 영원히_유재하", "사랑합니다_이재훈", "사랑의 서약_한동준",
                      "사랑하나요_이승환", "라라라_SG워너비", "언제나_허각", "결혼해줄래_이승기",
                      "Happy wedding song_이승환", "신부에게_유리상자", "연애_김현철", "감사_김동률",
                      "다행이다_이적", "사랑한다는 말_김동률", "러브_조장혁", "그대 고운 사람_이정렴",
                      "그대라면_알렉스", "I'm in love_라디", "두사람_성시경",
                      "Hey jude_비틀즈", "You are so beautiful_조 코커",
                      "You are the sunshine of my life_스티브원더",
                      "Love me tender_엠비스프레슬리",
                      "How deep is your love_비지스", "Marry you_브루노마스"
                    ].map((song, i) => (
                      <span key={i} className="py-1">· {song}</span>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="female-solo" id="songlist-female-solo" className="border rounded-xl bg-white px-5 md:px-6 shadow-sm scroll-mt-4">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-gray-900 hover:no-underline py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${MINT}15` }}>
                      <Music className="w-4 h-4" style={{ color: MINT }} />
                    </div>
                    여자 솔로
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1.5 text-sm text-gray-600">
                    {[
                      "그중에 그대를 만나_이선희", "자기야 여보야사랑해_린", "언제나 사랑해_제이세라",
                      "청혼_이소라", "I'm in love_나르샤", "Marry me_양파", "물들어_BMK",
                      "널 사랑하겠어_휘린", "우리 결혼할까_리사", "결혼할까요_씨아",
                      "달아요_박정현", "Je t'aime_해이", "잘할게요_브아걸",
                      "사랑합니다_신보라", "축복_권진원", "청혼_럼블피쉬",
                      "오르막길_정인", "반쪽이 되어줘요_리디아", "서약_알리",
                      "Love_나탈리콜", "Love you i do_제니퍼허드슨",
                      "When i fall in love_셀린디온", "Close to you_카펜터즈",
                      "A moment like this_캘리클락슨",
                      "I will always love you_휘트니휴스턴"
                    ].map((song, i) => (
                      <span key={i} className="py-1">· {song}</span>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="duet" id="songlist-duet" className="border rounded-xl bg-white px-5 md:px-6 shadow-sm scroll-mt-4">
                <AccordionTrigger className="text-base md:text-lg font-semibold text-gray-900 hover:no-underline py-5">
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full flex items-center justify-center" style={{ backgroundColor: `${MINT}15` }}>
                      <Users className="w-4 h-4" style={{ color: MINT }} />
                    </div>
                    남녀 듀엣
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-4 gap-y-1.5 text-sm text-gray-600">
                    {[
                      "남과여_김범수, 박선주", "다시태어나도_김도규에스더",
                      "기적_김동률, 이소은", "사랑사랑_김범수, 박정현",
                      "All for you_쿨", "짧은머리_허각, 정은지",
                      "결혼합니다_지천비화태사비애",
                      "욕심쟁이_김동률이소은",
                      "시작되는 연인들을 위해_홍경민, 한영",
                      "우리사랑이대로_주영훈, 이해진",
                      "결혼_가인최정철", "Endless love_머라이어캐리, 루더반더로스",
                      "Beauty and the beast (미녀와 야수 OST)",
                      "Take me as i am_(지킬앤하이드 OST)"
                    ].map((song, i) => (
                      <span key={i} className="py-1">· {song}</span>
                    ))}
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ SAFETY SYSTEM (Dark Section) ═══ */}
      <section className="py-14 md:py-24" style={{ backgroundColor: DARK_BG }}>
        <div className="container max-w-4xl mx-auto text-center">
          <AnimatedSection>
            <h2 className="text-xl md:text-3xl font-bold text-white mb-8 md:mb-10 leading-snug" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              예식 당일의 변수까지<br />
              <span style={{ color: MINT }}>시스템으로 대비합니다.</span>
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="grid grid-cols-3 gap-2 md:gap-4 mb-8 md:mb-10">
              {[
                { icon: Shield, title: "전속 계약 진행", sub: "펑크율 0%" },
                { icon: CheckCircle, title: "2시간·1시간 전", sub: "이중 체크" },
                { icon: Users, title: "예비 인력", sub: "상시 대기" },
              ].map((item, i) => (
                <div key={i} className="px-2 py-5 md:p-6 rounded-xl border border-white/10" style={{ backgroundColor: DARK_CARD }}>
                  <item.icon className="w-5 h-5 md:w-7 md:h-7 mx-auto mb-2.5 md:mb-3" style={{ color: MINT }} />
                  <p className="text-white/70 text-[10px] md:text-sm leading-tight">{item.title}</p>
                  <p className="font-semibold text-white text-xs md:text-base mt-1">{item.sub}</p>
                </div>
              ))}
            </div>
          </AnimatedSection>

          {/* CTA Grid */}
          <AnimatedSection delay={0.3}>
            <div className="grid grid-cols-3 gap-2 md:gap-4">
              {[
                { label: "실제 영상 확인", icon: Play, href: LINKS.ctaVideo },
                { label: "카카오톡 상담", icon: MessageSquare, href: LINKS.kakao },
                { label: "실제 후기 보기", icon: Star, href: LINKS.ctaReview },
              ].map((item, i) => (
                <a
                  key={i}
                  href={item.href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex flex-col items-center gap-2 px-2 py-4 md:p-5 rounded-xl border border-white/10 hover:border-white/30 transition-all duration-300 group"
                  style={{ backgroundColor: DARK_CARD }}
                >
                  <div
                    className="w-9 h-9 md:w-11 md:h-11 rounded-full flex items-center justify-center transition-all duration-300 group-hover:scale-110"
                    style={{ backgroundColor: `${MINT}20` }}
                  >
                    <item.icon className="w-4 h-4 md:w-5 md:h-5" style={{ color: MINT }} />
                  </div>
                  <span className="text-white text-[11px] md:text-base font-medium text-center leading-tight">
                    {item.label}
                  </span>
                </a>
              ))}
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* ═══ EVENTS (Light Section) ═══ */}
      <section className="py-16 md:py-24 bg-[#f8f6f3]">
        <div className="container max-w-4xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="SPECIAL EVENT" />
            <h2 className="text-2xl md:text-4xl font-bold text-gray-900 text-center mb-10 md:mb-12" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              후기 참여 혜택
            </h2>
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-6">
            <AnimatedSection delay={0.1}>
              <div className="p-6 md:p-7 rounded-xl bg-white border border-gray-100">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">숨고 리뷰 이벤트 참여 혜택</h3>
                <ul className="space-y-3 text-xs md:text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span style={{ color: MINT }}>•</span>
                    <span><strong style={{ color: MINT }}>2만원 할인</strong> 혜택</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: MINT }}>•</span>
                    <span>결혼 준비에 꼭 필요한 <strong>웨딩 체크리스트 자료</strong> 제공</span>
                  </li>
                  <li className="text-xs text-gray-400 ml-4">(실제 예식 준비에 활용 가능한 자료입니다)</li>
                </ul>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.2}>
              <div className="p-6 md:p-7 rounded-xl bg-white border border-gray-100">
                <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-4">블로그 후기 참여 혜택</h3>
                <ul className="space-y-3 text-xs md:text-sm text-gray-600">
                  <li className="flex items-start gap-2">
                    <span style={{ color: MINT }}>•</span>
                    <span><strong style={{ color: MINT }}>추가 혜택</strong> 제공</span>
                  </li>
                  <li className="flex items-start gap-2">
                    <span style={{ color: MINT }}>•</span>
                    <span>자세한 내용은 상담 시 안내드립니다</span>
                  </li>
                </ul>
                <a
                  href="https://blog.naver.com/inusmusics/220652958346"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-block mt-4 text-sm font-medium transition-colors hover:underline"
                  style={{ color: MINT }}
                >
                  자세히 알아보기 →
                </a>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* ═══ FAQ (Dark Section) ═══ */}
      <section className="py-16 md:py-24" style={{ backgroundColor: DARK_BG }}>
        <div className="container max-w-4xl mx-auto">
          <AnimatedSection>
            <SectionLabel en="FAQ" />
            <h2 className="text-2xl md:text-4xl font-bold text-white text-center mb-10 md:mb-12" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
              자주 묻는 질문
            </h2>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <Accordion type="single" collapsible className="space-y-3">
              <AccordionItem value="faq-1" className="border border-white/10 rounded-xl px-5 md:px-6" style={{ backgroundColor: DARK_CARD }}>
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline py-5">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold px-2.5 py-1 rounded-md" style={{ backgroundColor: MINT, color: 'white' }}>Q</span>
                    예식 당일 펑크가 걱정돼요.
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <div className="pl-10 text-white/80 text-sm md:text-base leading-relaxed space-y-4">
                    <p className="font-medium text-white">예식 당일까지 세 단계로 확인합니다.</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                        <span>예식 당일 <strong style={{ color: MINT }}>2시간 전</strong>, 싱어 준비 상태 1차 체크</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                        <span>예식 <strong style={{ color: MINT }}>1시간 전</strong>, 현장 도착 여부 2차 확인</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                        <span>만일의 상황대비, <strong style={{ color: MINT }}>예비 싱어 대기</strong></span>
                      </li>
                    </ul>
                    <div className="border-t border-white/10 pt-4 mt-4">
                      <p className="text-white/60 text-sm mb-2">또한 모든 싱어는</p>
                      <ul className="space-y-1.5">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                          <span>업체와 <strong>전속 계약 체결</strong> 후 진행되며</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                          <span><strong>사전 관리 시스템</strong>을 통해 철저히 관리됩니다</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: `${MINT}15` }}>
                      <p className="text-sm font-semibold" style={{ color: MINT }}>👉 그 결과, 지금까지 펑크율 0%를 유지하고 있습니다</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>

              <AccordionItem value="faq-2" className="border border-white/10 rounded-xl px-5 md:px-6" style={{ backgroundColor: DARK_CARD }}>
                <AccordionTrigger className="text-base md:text-lg font-semibold text-white hover:no-underline py-5">
                  <div className="flex items-center gap-3">
                    <span className="text-sm font-bold px-2.5 py-1 rounded-md" style={{ backgroundColor: MINT, color: 'white' }}>Q</span>
                    등급의 기준은 무엇인가요?
                  </div>
                </AccordionTrigger>
                <AccordionContent className="pb-5">
                  <div className="pl-10 text-white/80 text-sm md:text-base leading-relaxed space-y-4">
                    <p className="font-medium text-white">등급은 '실력'이 아닌 '<span style={{ color: MINT }}>경험</span>'을 기준으로 구분됩니다 😊</p>
                    <ul className="space-y-2">
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                        <span>모든 싱어는 일정 기준 이상의 실력을 갖춘 <strong>검증된 보컬리스트</strong>로 구성되어 있으며</span>
                      </li>
                      <li className="flex items-start gap-2">
                        <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                        <span>등급은 <strong>예식 진행 경험과 무대 경험</strong>에 따라 차별화되어 분류됩니다</span>
                      </li>
                    </ul>
                    <div className="border-t border-white/10 pt-4 mt-4">
                      <p className="text-white/60 text-sm mb-2">예를 들어</p>
                      <ul className="space-y-1.5">
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                          <span>기본 <strong>3년 이상</strong>의 축가 경험을 보유하고 있으며</span>
                        </li>
                        <li className="flex items-start gap-2">
                          <CheckCircle className="w-4 h-4 mt-0.5 shrink-0" style={{ color: MINT }} />
                          <span>많게는 <strong>10년 이상</strong>의 경력을 가진 싱어까지 구성되어 있습니다</span>
                        </li>
                      </ul>
                    </div>
                    <div className="mt-4 p-4 rounded-lg" style={{ backgroundColor: `${MINT}15` }}>
                      <p className="text-sm font-semibold" style={{ color: MINT }}>👉 즉, 모든 싱어는 일정 수준 이상의 실력을 기반으로 경험에 따라 등급이 나뉘는 구조입니다</p>
                    </div>
                  </div>
                </AccordionContent>
              </AccordionItem>
            </Accordion>
          </AnimatedSection>
        </div>
      </section>

      <ServiceCrossNav current="singer" background="#111111" />

      {/* ═══ FOOTER ═══ */}
      <footer className="py-10 md:py-12" style={{ backgroundColor: "#111111" }}>
        <div className="container max-w-5xl mx-auto text-center">
          <p className="text-base md:text-lg font-semibold mb-2 tracking-[0.2em]" style={{ color: MINT, fontFamily: "'Playfair Display', Georgia, serif" }}>
            INUS MUSIC
          </p>
          <p className="text-xs md:text-sm text-white/40 mb-4">INUS MUSIC · PREMIUM WEDDING VOCAL</p>
          <div className="flex items-center justify-center gap-4 md:gap-6 text-xs md:text-sm mb-6">
            <a href={LINKS.kakao} target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white/70 transition-colors">
              카카오톡: @inusmusics
            </a>
            <span className="text-white/10">|</span>
            <a href="https://blog.naver.com/inusmusics" target="_blank" rel="noopener noreferrer" className="text-white/40 hover:text-white/70 transition-colors">
              블로그
            </a>
          </div>
          <div className="border-t border-white/10 pt-5 mt-5 space-y-1">
            <p className="text-[11px] md:text-xs text-white/30">대표자: 신유진 | 사업자번호: 299-90-00178</p>
            <p className="text-[11px] md:text-xs text-white/30">사무실 주소: 서울 광진구 자양로 165 4층</p>
            <p className="text-[11px] md:text-xs text-white/30">TEL: 02-423-2772</p>
          </div>
          <p className="text-xs text-white/20 mt-4">&copy; 2015-{new Date().getFullYear()} INUS MUSIC. All rights reserved.</p>
        </div>
      </footer>

      {/* ── 등급별 싱어 명단 모달 (선정 기준 + 명단 → 블로그 이동) ── */}
      <AnimatePresence>
        {gradeModal && (
          <motion.div
            key="grade-modal"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
            className="fixed inset-0 z-[200] flex items-center justify-center p-4"
            style={{ backgroundColor: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(6px)' }}
            onClick={() => setGradeModal(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.95, y: 20 }}
              transition={{ duration: 0.3, ease: [0.23, 1, 0.32, 1] }}
              className="relative w-full max-w-lg overflow-hidden rounded-2xl"
              style={{ backgroundColor: DARK_CARD, maxHeight: '85vh', overflowY: 'auto' }}
              onClick={(e) => e.stopPropagation()}
            >
              <button
                onClick={() => setGradeModal(null)}
                className="absolute top-4 right-4 z-10 w-8 h-8 flex items-center justify-center rounded-full text-white/60 hover:text-white transition-colors"
                style={{ backgroundColor: 'rgba(0,0,0,0.3)' }}
              >
                <X className="w-4 h-4" />
              </button>

              <div className="p-6 md:p-8">
                <div className="flex items-center gap-3 mb-2">
                  <span
                    className="px-3 py-1.5 text-xs font-bold rounded-lg"
                    style={{ backgroundColor: GRADE_INFO[gradeModal].color, color: GRADE_INFO[gradeModal].textColor }}
                  >
                    {GRADE_INFO[gradeModal].label}
                  </span>
                  <p className="text-white/50 text-xs md:text-sm">{GRADE_INFO[gradeModal].criteria}</p>
                </div>
                <h3 className="text-xl md:text-2xl font-bold text-white mt-3 mb-5" style={{ fontFamily: "'Playfair Display', Georgia, serif" }}>
                  {GRADE_INFO[gradeModal].label} 싱어 명단
                </h3>

                {/* 선정 기준 안내 */}
                <div className="rounded-xl p-4 mb-6 space-y-2.5" style={{ backgroundColor: 'rgba(255,255,255,0.04)', border: '1px solid rgba(255,255,255,0.08)' }}>
                  <p className="text-[11px] md:text-xs text-white/40 mb-1">이너스뮤직 싱어 등급 선정 기준</p>
                  {(["premium", "best", "standard"] as const).map((g) => (
                    <div key={g} className="flex items-center gap-2.5">
                      <span
                        className="w-[74px] flex-shrink-0 text-center px-2 py-1 text-[10px] font-bold rounded-md"
                        style={{
                          backgroundColor: GRADE_INFO[g].color,
                          color: GRADE_INFO[g].textColor,
                          opacity: g === gradeModal ? 1 : 0.4,
                        }}
                      >
                        {GRADE_INFO[g].label}
                      </span>
                      <span className={`text-xs md:text-sm ${g === gradeModal ? "text-white font-medium" : "text-white/35"}`}>
                        {GRADE_INFO[g].criteria}
                      </span>
                    </div>
                  ))}
                </div>

                {/* 명단 */}
                <div className="space-y-2 mb-6">
                  {[...SINGER_PROFILES.filter((s) => s.grade === gradeModal), ...ROSTER_ONLY_SINGERS.filter((s) => s.grade === gradeModal)].map((s) => (
                    <div key={s.name} className="flex items-center gap-3 p-2.5 rounded-xl" style={{ backgroundColor: 'rgba(255,255,255,0.03)' }}>
                      <img loading="lazy" decoding="async" src={s.image} alt={s.name} className="w-10 h-10 rounded-full object-cover flex-shrink-0" />
                      <div>
                        <p className="text-sm font-semibold text-white">{s.name}</p>
                        <p className="text-[11px] text-white/40">{s.career}</p>
                      </div>
                    </div>
                  ))}
                </div>

                <a
                  href={gradeModal === "premium" ? LINKS.singerPremium : gradeModal === "best" ? LINKS.singerBest : LINKS.singerStandard}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center justify-center gap-2 w-full px-5 py-3 text-sm text-white rounded-xl font-medium transition-all hover:opacity-90"
                  style={{ backgroundColor: MINT }}
                >
                  등급별 프로필 보기
                  <ExternalLink className="w-4 h-4" />
                </a>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
