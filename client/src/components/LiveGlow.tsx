/**
 * '실황영상보기' 플로팅 버튼 글로우 (전 사이트 공통 파일 — 수정 시 8개 페이지 동일 반영)
 *
 * 원칙: 상시 점멸 금지 · 탐색 방해 금지 · 간헐적으로만.
 *  - 버튼이 나타난 뒤, 충분히 둘러본 시점(스크롤 45% 이상 또는 체류 30초)에 첫 은은한 라운드
 *  - 스크롤이 멈춘 상태에서만 시작, 한 라운드 ≈ 7.4초(느린 호흡 2회 + 빛 한 번 스침)
 *  - 이후 45초 이상 간격, 페이지당 최대 3회
 *  - 버튼에 마우스를 올리거나 터치/클릭하면 그 세션에서는 더 이상 효과를 보이지 않음
 *  - prefers-reduced-motion 이면 아예 동작하지 않음
 *  - 효과가 켜진 동안에만 DOM/스타일이 존재하고, opacity·transform 만 애니메이션(레이아웃·페인트 부담 최소)
 */
import { useCallback, useEffect, useRef, useState } from "react";

const STORAGE_KEY = "inus_live_btn_seen";
const ROUND_MS = 7400;
const REST_MS = 45000;
const MAX_ROUNDS = 3;

function seen() {
  try {
    return sessionStorage.getItem(STORAGE_KEY) === "1";
  } catch {
    return false;
  }
}

export function useLiveGlow(visible: boolean) {
  const [on, setOn] = useState(false);
  const stopped = useRef(false);

  const dismiss = useCallback(() => {
    stopped.current = true;
    setOn(false);
    try {
      sessionStorage.setItem(STORAGE_KEY, "1");
    } catch {
      /* 저장소 사용 불가 시 이번 방문에서만 중단 */
    }
  }, []);

  useEffect(() => {
    if (!visible || seen()) return;
    if (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches) return;

    const shownAt = Date.now();
    let lastScroll = Date.now();
    let lastEnd = 0;
    let rounds = 0;
    let running = false;
    let endTimer: number | undefined;

    const onScroll = () => {
      lastScroll = Date.now();
    };
    window.addEventListener("scroll", onScroll, { passive: true });

    const tick = () => {
      if (stopped.current || running || document.hidden) return;
      if (rounds >= MAX_ROUNDS) return;
      const now = Date.now();
      if (now - lastScroll < 900) return; // 스크롤 중에는 건드리지 않음
      const doc = document.documentElement;
      const depth = (window.scrollY + window.innerHeight) / Math.max(doc.scrollHeight, 1);
      const dwell = now - shownAt;
      const ready =
        rounds === 0 ? (dwell >= 6000 && depth >= 0.45) || dwell >= 30000 : now - lastEnd >= REST_MS;
      if (!ready) return;
      running = true;
      rounds += 1;
      setOn(true);
      endTimer = window.setTimeout(() => {
        running = false;
        lastEnd = Date.now();
        setOn(false);
      }, ROUND_MS);
    };
    const id = window.setInterval(tick, 1000);

    return () => {
      window.clearInterval(id);
      window.clearTimeout(endTimer);
      window.removeEventListener("scroll", onScroll);
      setOn(false);
    };
  }, [visible]);

  return { on, dismiss };
}

/** 버튼(<a className="relative ...">) 안 첫 번째 자식으로 넣는 글로우 레이어. rgb 예: "201,169,110" */
export function LiveGlowLayer({ rgb }: { rgb: string }) {
  return (
    <>
      <style>{`
        @keyframes inusLiveBreath { 0%,100% { opacity: 0; } 50% { opacity: 1; } }
        @keyframes inusLiveSheen { 0% { transform: translateX(-130%) skewX(-18deg); opacity: 0; }
          25% { opacity: 1; } 100% { transform: translateX(260%) skewX(-18deg); opacity: 0; } }
        .inus-live-ring { animation: inusLiveBreath 3.6s ease-in-out 2 both; will-change: opacity; }
        .inus-live-sheen i { animation: inusLiveSheen 1.7s ease-in-out 0.5s 1 both; will-change: transform, opacity; }
        @media (prefers-reduced-motion: reduce) { .inus-live-ring, .inus-live-sheen i { animation: none; opacity: 0; } }
      `}</style>
      <span
        aria-hidden="true"
        className="inus-live-ring pointer-events-none absolute inset-0"
        style={{
          borderRadius: "inherit",
          boxShadow: `0 0 0 1px rgba(${rgb},0.55), 0 0 12px 1px rgba(${rgb},0.32), 0 0 28px 4px rgba(${rgb},0.16)`,
        }}
      />
      <span
        aria-hidden="true"
        className="inus-live-sheen pointer-events-none absolute inset-0 overflow-hidden"
        style={{ borderRadius: "inherit" }}
      >
        <i
          className="absolute top-0 bottom-0 left-0 block w-1/3"
          style={{ background: `linear-gradient(90deg, transparent, rgba(${rgb},0.22), transparent)` }}
        />
      </span>
    </>
  );
}
