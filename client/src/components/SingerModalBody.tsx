import type { ReactNode } from "react";

/**
 * 축가 싱어 영상 모달 본문 (허브 /singer · 개별 inusmusic.kr 동일 파일)
 * 구성 순서: 1) 이름·등급  2) 실제 축가 영상  3) 주요 프로필·핵심 이력  4) 더 자세한 프로필 보기
 * 이력 데이터는 이 파일의 SINGER_HIGHLIGHTS 한 곳에서만 관리합니다. 첫 항목은 항상 "축가 경력 …" 입니다.
 */
const MINT = "#5BBCB4";
const GOLD = "#C9A96E";

export const SINGER_HIGHLIGHTS: Record<string, string[]> = {
  "제은빈": [
    "축가 경력 10년 이상",
    "뮤지컬 ‘레미제라블’ 판틴·에포닌 역",
    "뮤지컬 ‘영웅’ 링링 역",
    "뮤지컬 ‘키다리 아저씨’ 안나 역",
    "뮤지컬 ‘프리즌’ 교도관 역",
    "국제 뮤지컬 페스티벌 대학생 뮤지컬대상",
    "광복 70주년 기념 콘서트 ‘울림’ 공연",
    "순천만 물빛축제 및 다수 기업·문화행사 축하공연",
  ],
  "박달해": [
    "축가 경력 10년 이상",
    "인덕대학교 연예 콩쿠르 대상",
    "이정선·배연희·원재웅 교수 사사",
    "가수 에일리 가이드 보컬 참여",
    "다수 음원 가이드 보컬 활동",
    "신도림 디큐브시티 문화센터 및 홍대 라이브 공연",
    "현 밴드 ‘사계절’ 보컬",
  ],
  "한재원": [
    "축가 경력 5년 이상",
    "동신대학교 실용음악학과 졸업",
    "상명대학교 일반대학원 뉴미디어음악학과 석사과정",
    "제2회 광주광역시 국제음악제 및 버스킹 경연대회 대상",
    "디지털 싱글 ‘봄이 와도’, ‘우주 한가운데’ 발매",
    "정민서 EP ‘변하지 않는 것들’ 코러스 및 보컬 디렉팅",
    "실용음악학원 보컬 강사 및 중학교 밴드부 지도",
    "제주 신화월드 엠라운지 공연",
    "Seoul City Music Festival 및 다수 문화예술축제 공연",
  ],
  "최병준": [
    "축가 경력 5년 이상",
    "호원대학교 실용음악학부 보컬 전공",
    "CBS 전국 청소년 실용음악콩쿠르 입상",
    "상상마당 ‘수작’ 공연 참여",
    "뉴트로 콘서트 보컬 참여",
    "CCM·재즈 등 다양한 장르의 축가 경험",
    "다수 가이드 보컬 활동",
  ],
  "서동준": [
    "축가 경력 5년 이상",
    "Mnet ‘노래방 서바이벌 VS’ 3차 진출",
    "호원대학교 신입생 공연 ‘수작’ 메인보컬 참여",
    "싱글 앨범 ‘우리가 처음으로 함께 본 영화는’(with 이병준) 메인보컬 참여",
  ],
  "이윤주": [
    "축가 경력 5년 이상",
    "제3회 전국고교가요제 금상",
    "제16회 Joinhand 청소년가요제 특별상",
    "경기도청소년 종합예술제 고양시대회 동상",
    "인천평화창작가요제 예술상 수상 및 ‘HOME’ 발매",
    "‘월간 윤종신’ 리메이크 참여",
    "프리즘홀 및 홍대 언플러그드 라이브 공연",
    "Alive Hall 개인 기획공연 및 다수 문화예술 공연",
  ],
  "김영일": [
    "축가 경력 10년 이상",
    "서울종합예술학교 4년제 학사 졸업(2년 전액 장학생)",
    "현 보컬그룹 ‘텐야드’ 메인보컬",
    "디지털 싱글 ‘Forever with & Goodbye’ 발매",
    "미니앨범 ‘Shine’ 발매",
    "‘슈퍼스타K3’ 화제의 인물",
    "JTN 주최 린·박재범 콘서트 게스트 참여",
    "문화체육관광부 주최 라이브카 콘서트 다수 참여",
    "다수 대학 축제 및 행사 공연",
  ],
  "김은서": [
    "축가 경력 4년 이상",
    "호원대학교 보컬 전공",
    "백석대학교 뮤지컬 전공",
    "싱글 앨범 ‘Text me - !’ 발매(작사·작곡·편곡·보컬)",
    "Tokai·박지현 등 가이드 보컬 및 코러스 세션 참여",
    "동아방송예술대학교 영상제작 졸업작품 OST 탑라인 및 보컬 참여",
    "2026 박지현 콘서트 콰이어 참여",
    "‘인기가요’·‘음악중심’ 등 음악방송 무대 참여",
    "벨라시타 월간 버스킹 및 서울공예문화대전 초청 공연",
    "다수 라이브 공연 및 정기 버스킹 활동",
  ],
};

/**
 * 의미 단위 줄바꿈: 짧은 작품명(‘…’), 괄호 묶음(…), 가운뎃점으로 이어진 이름은 한 덩어리로 묶고
 * 나머지는 어절(공백) 단위로만 줄을 바꾼다. (Safari 는 "(" 바로 뒤에서 줄을 끊는 문제가 있어 괄호는 항상 묶음)
 */
const CHUNK = /((?:‘[^’]*’[^\s‘(]*)+|\([^)]*\)[^\s(]*|[^\s·]+(?:·[^\s·]+)+)/;
function renderItem(text: string): ReactNode {
  return text.split(CHUNK).map((s, i) => {
    if (i % 2 === 0) return s;
    const keep = s.startsWith("(") || s.length <= 16;
    return keep ? (
      <span key={i} className="whitespace-nowrap">
        {s}
      </span>
    ) : (
      s
    );
  });
}

type Singer = {
  name: string;
  desc: string;
  profileUrl: string;
  grade: "premium" | "best" | "standard";
  styles: string[];
  videoId?: string;
};

export function gradeLabel(g: Singer["grade"]) {
  return g === "premium" ? "PREMIUM" : g === "best" ? "BEST" : "STANDARD";
}

export default function SingerModalBody({
  singer,
  abbr,
  jsApi = false,
}: {
  singer: Singer;
  abbr: Record<string, string>;
  jsApi?: boolean;
}) {
  const items = SINGER_HIGHLIGHTS[singer.name];
  return (
    <div className="flex flex-col" data-singer-modal={singer.name}>
      {/* 1. 이름 · 등급 */}
      <div className="px-5 pt-5 pb-4 pr-14 flex flex-col gap-2.5">
        <div>
          <p className="lbl lbl-mb uppercase mb-1" style={{ color: MINT }}>SINGER PROFILE</p>
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
            <h3 className="t3 en text-[#F0EFE9]">{singer.name}</h3>
            <span
              className="t8 flex-shrink-0 px-2.5 py-1 rounded-lg"
              style={{
                backgroundColor: singer.grade === "premium" ? GOLD : singer.grade === "best" ? MINT : "rgba(255,255,255,0.15)",
                color: singer.grade === "standard" ? "rgba(255,255,255,0.85)" : "#0D0E12",
              }}
            >
              {gradeLabel(singer.grade)}
            </span>
          </div>
        </div>
        <p className="t7 text-[rgba(240,239,233,0.70)]">{singer.desc}</p>
        <div className="flex flex-wrap gap-1.5">
          {singer.styles.map((st) => (
            <span key={st} className="t8 px-2 py-0.5 rounded-full" style={{ backgroundColor: "rgba(91,188,180,0.15)", color: MINT, border: `1px solid ${MINT}44` }}>
              {abbr[st] ?? st}
            </span>
          ))}
        </div>
      </div>

      {/* 2. 실제 축가 영상 (기존 그대로) */}
      <div className="relative w-full bg-black" style={{ paddingBottom: "56.25%" }}>
        <iframe
          key={singer.videoId}
          src={`https://www.youtube.com/embed/${singer.videoId}?autoplay=1&mute=0&rel=0&modestbranding=1${jsApi ? "&enablejsapi=1" : ""}`}
          title={`${singer.name} 축가 영상`}
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowFullScreen
          className="absolute inset-0 w-full h-full"
          style={{ border: "none" }}
        />
      </div>

      {/* 3. 주요 프로필 · 핵심 이력 / 4. 더 자세한 프로필 보기 */}
      <div className="px-5 pt-5 pb-5 flex flex-col gap-4">
        {items && (
          <div>
            <p className="t8 text-[rgba(240,239,233,0.70)] mb-3">주요 프로필</p>
            <ul className="flex flex-col gap-2" data-singer-highlights>
              {items.map((it, i) => (
                <li key={i} className="t7 flex items-start gap-2.5 text-[rgba(240,239,233,0.85)]" style={i === 0 ? { color: "#F0EFE9", fontWeight: 600 } : undefined}>
                  <span aria-hidden className="flex-shrink-0 w-1 h-1 rounded-full" style={{ marginTop: "calc(0.8em - 2px)", backgroundColor: "rgba(91,188,180,0.7)" }} />
                  <span className="min-w-0">{renderItem(it)}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
        <a
          href={singer.profileUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="b1 inline-flex items-center justify-center gap-2 px-5 py-2.5 text-[#0d0e12] rounded-lg transition-all hover:opacity-90 w-full"
          style={{ backgroundColor: MINT }}
        >
          <span className="whitespace-nowrap">더 자세한 프로필 보기 →</span>
        </a>
      </div>
    </div>
  );
}
