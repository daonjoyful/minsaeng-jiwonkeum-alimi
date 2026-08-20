import type { Metadata } from "next";

export const metadata: Metadata = { title: "2026 민생지원금 4차 | 지역별 신청 대상과 지급액", description: "2026 민생지원금 4차 지역별 지급액, 신청 기간, 대상 여부를 한눈에 확인하세요." };

const audienceLinks = ["의령·함평 등 50만원 지급 지역 거주자", "30만~35만원 지급 지역 거주자", "20만원 이하 지급 지역 거주자", "내 지역 지원 여부를 아직 모르는 분"];
const details = [
  ["2026 민생지원금 4차란", "2026년 하반기 여러 지방자치단체가 추석을 앞두고 지역 경제 활성화를 위해 자체 예산으로 추진하는 민생회복·민생안정 지원금입니다. 전국 일괄 지급이 아니라 지자체별로 대상, 금액, 신청 기간이 각각 다릅니다."],
  ["지역별 지급액이 다른 이유", "지자체마다 가용 예산과 조례가 달라 지급액에 차이가 생깁니다. 의령군·함평군처럼 1인 50만원을 지급하는 지역이 있는 반면, 10만원 수준을 지급하는 지역도 있어 본인 거주지 기준으로 확인해야 합니다."],
  ["신청 시 꼭 확인할 점", "지자체별 주민등록 기준일과 신청 기간이 다릅니다. 대부분 주민센터 방문 신청이 원칙이므로 공고된 기간 안에 신분증을 지참해 방문하거나, 지역별 공식 온라인 신청 안내를 확인하세요."]
];

export default function Home() {
  return <main className="site-shell">
    <div className="notice-bar"><span aria-hidden="true">✦</span> 2026 민생지원금 4차 알리미</div>
    <section className="hero section-pad"><span className="eyebrow">지역별 신청 마감 임박</span><p className="hero-kicker">추석 전 최대 50만원, 우리 지역도 대상일까?</p><h1>2026 민생지원금 4차<br /><em>최대 50만원</em> 신청 대상 지역</h1><p className="hero-sub">지역별 지급액과 신청 기간을 빠르게 확인하고<br />놓치지 않게 미리 준비하세요.</p></section>
    <section className="section-pad proof-wrap"><article className="proof-card"><h2><span aria-hidden="true">🏷️</span> 지역에 따라 최대 50만원까지</h2><strong>의령군·함평군 1인 50만원 지급</strong><p>지자체별로 신청 기간이 정해져 있고 기간이 지나면 신청이 어려우니, 대상 지역 여부와 신청 기간을 미리 확인해두는 것이 좋습니다.</p></article></section>
    <section className="section-pad audience-section"><h2 className="section-title"><span aria-hidden="true">✦</span> 아래에서 내 상황에 맞게 확인하세요</h2><div className="audience-list">{audienceLinks.map(label => <a className="audience-link" href="#check" key={label}><span>{label}</span><span className="arrow" aria-hidden="true">›</span></a>)}</div></section>
    <section className="section-pad cta-section" id="check"><span className="eyebrow">2026 민생지원금 4차 대상 확인</span><h2>내가 사는 지역<br />민생지원금 대상인지 확인</h2><p>지역별 지급액과 신청 기간이 모두 달라서<br />공식 정보로 한 번에 확인하는 게 가장 정확해요.</p><div className="cta-note">의령군·함평군은 1인 50만원, 그 외 지역도<br />10만원~35만원까지 지급 중이에요!</div><a className="primary-cta" href="https://www.gov.kr/" target="_blank" rel="noreferrer">내 지역 지원금 대상 확인하기 <span aria-hidden="true">›</span></a><small>※ 실제 대상·금액·기간은 거주지 시·군·구 공식 공고를 통해 다시 확인하세요.</small></section>
    <section className="section-pad details-section"><details><summary>더보기 <span aria-hidden="true">⌄</span></summary><div className="details-content">{details.map(([title, body]) => <article key={title}><h3>💡 {title} <span aria-hidden="true">›</span></h3><p>{body}</p></article>)}<p className="source-note">이 페이지의 정보는 지방자치단체의 2026년 민생회복·민생안정 지원금 공고를 바탕으로 작성되었으며, 최신 내용은 반드시 공식 채널에서 확인하시기 바랍니다.</p></div></details></section>
    <footer>© 2026 민생지원금 4차 알리미</footer>
  </main>;
}

