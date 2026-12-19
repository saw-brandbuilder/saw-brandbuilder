import Footer from '../components/layout/Footer';

export const PRIVACY_EFFECTIVE = '2026-12-02';

export default function PrivacyPage() {
  return (
    <>
      <header className="rs-nav">
        <div className="container rs-nav__inner">
          <a href="/" className="logo" aria-label="S A W brandbuilder 홈">
            <img src="/logo_light.svg" alt="S A W brandbuilder" className="rs-logo" />
          </a>
          <nav className="rs-nav__menu">
            <a href="/" className="rs-nav__link">Home</a>
            <a href="/resources/" className="rs-nav__link">Resources</a>
            <a href="/blog/" className="rs-nav__link">Blog</a>
          </nav>
        </div>
      </header>

      <main className="rs">
        <article className="container pv">
          <div className="rs-eyebrow">PRIVACY POLICY</div>
          <h1 className="rs-title">개인정보 처리방침</h1>
          <p className="pv-meta rs-mono">시행일 {PRIVACY_EFFECTIVE} · 개정 2026-12-07</p>

          <p>S A W Brandbuilder(이하 회사)는 개인정보 보호법에 따라 이용자의 개인정보를 보호하고 관련 고충을 원활하게 처리하기 위해 다음과 같이 처리방침을 둡니다.</p>

          <h2>제1조 처리 목적</h2>
          <ol>
            <li>문의 응대: 생산·브랜드 관련 문의 확인, 답변, 상담 진행</li>
            <li>업데이트 안내: 자료실 무료 양식의 업데이트 버전 안내(신청한 경우에만)</li>
          </ol>
          <p>회사는 위 목적 외의 용도로 개인정보를 쓰지 않으며, 영업·광고 메일을 보내지 않습니다. 목적이 바뀌면 다시 동의를 받습니다.</p>

          <h2>제2조 처리 항목과 수집 방법</h2>
          <div className="pv-table"><table>
            <thead><tr><th>구분</th><th>항목</th><th>수집 방법</th></tr></thead>
            <tbody>
              <tr><td>문의</td><td>이름, 메일 주소, 브랜드·회사명(선택), 문의 주제, 문의 내용, 첨부 파일(선택)</td><td>사이트 문의 폼</td></tr>
              <tr><td>업데이트 안내</td><td>메일 주소</td><td>자료실 업데이트 안내 신청 칸</td></tr>
            </tbody>
          </table></div>

          <h2>제3조 보유 및 이용 기간</h2>
          <div className="pv-table"><table>
            <thead><tr><th>구분</th><th>보유 기간</th></tr></thead>
            <tbody>
              <tr><td>문의</td><td>문의 처리 완료 후 1년</td></tr>
              <tr><td>업데이트 안내</td><td>수신 거부 요청 시까지, 최대 2년</td></tr>
            </tbody>
          </table></div>

          <h2>제4조 파기 절차와 방법</h2>
          <p>보유 기간이 지나거나 목적을 이루면 지체 없이 파기합니다. 전자 파일은 복구할 수 없는 방법으로 지우고, 출력물은 분쇄합니다.</p>

          <h2>제5조 제3자 제공</h2>
          <p>회사는 이용자의 개인정보를 제3자에게 제공하지 않습니다. 법령에 특별한 규정이 있는 경우만 예외로 합니다.</p>

          <h2>제6조 처리 위탁과 국외 이전</h2>
          <p>회사는 폼 접수와 보관을 아래 업체에 맡기며, 이 과정에서 개인정보가 국외로 이전됩니다.</p>
          <div className="pv-table"><table>
            <tbody>
              <tr><th>이전받는 자</th><td>Forminit(영국), 연락처: forminit.com 고객 지원</td></tr>
              <tr><th>이전 국가</th><td>아일랜드(EU), AWS 데이터센터</td></tr>
              <tr><th>이전 항목</th><td>제2조의 문의·업데이트 안내 항목</td></tr>
              <tr><th>이전 시기·방법</th><td>폼 제출 즉시, 암호화된 네트워크로 전송</td></tr>
              <tr><th>이용 목적·보유 기간</th><td>폼 접수·보관, 제3조의 보유 기간과 같음</td></tr>
              <tr><th>거부 방법과 효과</th><td>폼을 쓰지 않고 <a href="mailto:saw@saw-brandbuilder.com">saw@saw-brandbuilder.com</a> 으로 직접 연락할 수 있습니다. 이 경우 국외로 이전되지 않습니다.</td></tr>
            </tbody>
          </table></div>

          <h2>제7조 이용자의 권리</h2>
          <p>이용자는 언제든지 자신의 개인정보 열람, 정정, 삭제, 처리 정지와 동의 철회를 요구할 수 있습니다. 아래 책임자에게 메일로 요청하면 지체 없이 처리합니다.</p>

          <h2>제8조 안전성 확보 조치</h2>
          <p>폼 데이터는 전송과 저장 중 암호화되며, 관리 계정은 대표 1인만 접근합니다. 안내 메일은 받는 사람이 서로 보이지 않게(숨은 참조 또는 발송 도구) 보냅니다.</p>

          <h2>제9조 쿠키와 접속 기록</h2>
          <p>회사 사이트는 이용자를 식별하거나 추적하는 쿠키를 쓰지 않습니다. 사이트 개선을 위해 호스팅 업체 Vercel(미국)의 방문 통계 기능(Vercel Web Analytics)을 씁니다. 이 기능은 쿠키를 쓰지 않으며, 방문한 페이지, 유입 경로, 기기·브라우저 종류, 국가 같은 정보를 개인을 알아볼 수 없는 형태로 모아 통계로만 보여 줍니다.</p>
          <p>또한 글꼴(Google Fonts, jsDelivr)과 문의 폼(Forminit)을 불러오는 과정에서 각 서비스에 접속 IP 등 기본 접속 정보가 전달될 수 있고, Vercel은 보안과 운영을 위해 접속 기록을 일정 기간 보관할 수 있습니다.</p>

          <h2>제10조 개인정보 보호책임자</h2>
          <ul>
            <li>책임자: 양진호(대표)</li>
            <li>메일: <a href="mailto:saw@saw-brandbuilder.com">saw@saw-brandbuilder.com</a></li>
            <li>전화: +82 10-5124-0538</li>
          </ul>

          <h2>제11조 권익 침해 구제</h2>
          <p>개인정보 침해 신고나 상담은 개인정보침해신고센터(국번 없이 118), 개인정보분쟁조정위원회(1833-6972)에 할 수 있습니다.</p>

          <h2>제12조 시행일</h2>
          <p>이 처리방침은 2026년 12월 2일부터 적용합니다.</p>
          <p>개정 이력: 2026년 12월 7일 제9조에 방문 통계 기능(Vercel Web Analytics) 사용을 추가했습니다.</p>
        </article>
      </main>
      <Footer />
    </>
  );
}
