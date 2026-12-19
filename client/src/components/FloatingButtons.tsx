/**
 * 하단 플로팅 버튼
 * 한 줄: [ ▶ 실황영상보기 ] [ SNS 아이콘 pill ] [ 💬 카카오톡 상담 ]
 * 히어로 섹션(100vh) 지나면 하단에 나타남
 */
import { useState, useEffect } from "react";
import { MessageCircle, Play, Globe } from "lucide-react";
import { useLiveGlow, LiveGlowLayer } from "@/components/LiveGlow";

const NaverBlogIcon = () => (
  <svg width="13" height="13" viewBox="0 0 24 24">
    <path
      d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z"
      fill="none"
      stroke="rgba(0,210,100,0.85)"
      strokeWidth="1.8"
      strokeLinejoin="round"
    />
    <path
      d="M16.273 12.845L7.376 0H0v24h7.727V11.155L16.624 24H24V0h-7.727z"
      fill="currentColor"
    />
  </svg>
);

const YoutubeIcon = () => (
  <svg width="16" height="16" viewBox="0 0 24 24">
    <path
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
      fill="none"
      stroke="rgba(255,50,50,0.85)"
      strokeWidth="0.8"
      strokeLinejoin="round"
    />
    <path
      d="M23.498 6.186a3.016 3.016 0 0 0-2.122-2.136C19.505 3.545 12 3.545 12 3.545s-7.505 0-9.377.505A3.017 3.017 0 0 0 .502 6.186C0 8.07 0 12 0 12s0 3.93.502 5.814a3.016 3.016 0 0 0 2.122 2.136c1.871.505 9.376.505 9.376.505s7.505 0 9.377-.505a3.015 3.015 0 0 0 2.122-2.136C24 15.93 24 12 24 12s0-3.93-.502-5.814zM9.545 15.568V8.432L15.818 12l-6.273 3.568z"
      fill="currentColor"
    />
  </svg>
);

const InstagramIcon = () => (
  <svg width="15" height="15" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg">
    <defs>
      <radialGradient id="ig-grad1" cx="30%" cy="107%" r="150%">
        <stop offset="0%" stopColor="#fdf497" />
        <stop offset="5%" stopColor="#fdf497" />
        <stop offset="45%" stopColor="#fd5949" />
        <stop offset="60%" stopColor="#d6249f" />
        <stop offset="90%" stopColor="#285AEB" />
      </radialGradient>
    </defs>
    <rect x="2" y="2" width="20" height="20" rx="6" ry="6" fill="url(#ig-grad1)" />
    <rect x="7" y="7" width="10" height="10" rx="3" ry="3" fill="none" stroke="white" strokeWidth="1.5" />
    <circle cx="12" cy="12" r="2.5" fill="none" stroke="white" strokeWidth="1.5" />
    <circle cx="16.5" cy="7.5" r="0.8" fill="white" />
  </svg>
);

const snsLinks = [
  {
    label: "홈페이지",
    href: "http://inusmusic.com/",
    icon: Globe,
    isLucide: true,
  },
  {
    label: "인스타그램",
    href: "https://www.instagram.com/inusmusic/",
    icon: InstagramIcon,
    isLucide: false,
  },
  {
    label: "유튜브",
    href: "https://www.youtube.com/channel/UC1zF6ZTCwMxzK9fEqI9ESLA",
    icon: YoutubeIcon,
    isLucide: false,
  },
];

export default function FloatingButtons() {
  const [visible, setVisible] = useState(false);
  const live = useLiveGlow(visible);

  useEffect(() => {
    const handleScroll = () => {
      const heroHeight = window.innerHeight;
      setVisible(window.scrollY > heroHeight * 1.0);
    };
    window.addEventListener("scroll", handleScroll, { passive: true });
    handleScroll();
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <div
      data-bottom-bar
      className={`fixed bottom-0 left-0 right-0 z-50 transition-all duration-500 pointer-events-none ${
        visible ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
      }`}
    >
      <div className="flex justify-center items-stretch px-2 min-[480px]:px-4 pb-6 gap-1.5 min-[480px]:gap-2">

        {/* 왼쪽: 실황영상보기 */}
        <a
          href="https://www.youtube.com/playlist?list=PL1QdKg932DWJUTbAhctW6hoyJ6RtG3M4m"
          target="_blank"
          rel="noopener noreferrer"
          className={`relative ${visible ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center gap-2 px-2.5 min-[480px]:px-4 py-3 backdrop-blur-sm border transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.25)] group shrink-0`}
          style={{ backgroundColor: 'rgba(26,26,26,0.92)', borderColor: 'rgba(91,188,180,0.35)', color: '#e8f8f7' }}
          onPointerEnter={live.dismiss}
          onClick={live.dismiss}
        >
          {live.on && <LiveGlowLayer rgb="91,188,180" />}
          <Play className="max-[479px]:hidden w-4 h-4 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} style={{ color: '#5BBCB4' }} />
          <span className="b4 whitespace-nowrap">
            실황영상보기
          </span>
        </a>

        {/* 가운데: SNS 아이콘 */}
        <div
          className={`${visible ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center gap-0 max-[359px]:hidden backdrop-blur-sm border shadow-[0_8px_24px_rgba(0,0,0,0.25)] shrink-0`}
          style={{ backgroundColor: 'rgba(26,26,26,0.92)', borderColor: 'rgba(240,239,233,0.10)' }}
        >
          {snsLinks.map((sns, i) => (
            <a
              key={sns.label}
              href={sns.href}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={sns.label}
              className={`flex items-center justify-center w-8 min-[480px]:w-11 h-full transition-all duration-200 active:scale-95 ${
                i < snsLinks.length - 1 ? "border-r" : ""
              }`}
              style={{ color: 'rgba(91,188,180,0.7)', borderColor: 'rgba(91,188,180,0.15)' }}
            >
              {sns.isLucide
                ? <sns.icon className="w-[13px] h-[13px]" strokeWidth={1.5} />
                : <sns.icon />
              }
            </a>
          ))}
        </div>

        {/* 오른쪽: 카카오톡 상담 */}
        <a
          href="https://pf.kakao.com/_wxovaM/chat"
          target="_blank"
          rel="noopener noreferrer"
          className={`${visible ? 'pointer-events-auto' : 'pointer-events-none'} flex items-center gap-2 px-2.5 min-[480px]:px-4 py-3 transition-all duration-300 shadow-[0_8px_24px_rgba(0,0,0,0.25)] group shrink-0`}
          style={{ backgroundColor: '#5BBCB4', color: '#0D0E12' }}
        >
          <MessageCircle className="max-[479px]:hidden w-4 h-4 group-hover:scale-110 transition-transform duration-300" strokeWidth={1.5} />
          <span className="b4 whitespace-nowrap">
            카카오톡 상담
          </span>
        </a>

      </div>
    </div>
  );
}
