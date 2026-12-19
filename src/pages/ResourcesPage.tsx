import { useEffect, useState, type FormEvent } from 'react';
import Footer from '../components/layout/Footer';
import ContactModal from '../components/ui/ContactModal';
import { resources, type Resource } from '../data/resources';


// 업데이트 메일 구독: 처리방침(/privacy, 2026-12-02 시행) 게시와 함께 공개. 목적은 업데이트 안내 전용(A안)
const SIGNUP_ENABLED = true;

// 다운로드 횟수: Hobby 플랜엔 커스텀 이벤트가 없어서, 가상 페이지뷰(/download/R-001-xlsx)로 기록한다.
type VaFn = (event: 'pageview', props: { route: string; path: string }) => void;
const countDownload = (id: string, format: string) => {
  const va = (window as unknown as { va?: VaFn }).va;
  va?.('pageview', { route: '/download/[file]', path: `/download/${id}-${format.toLowerCase()}` });
};

const idFromHash = () => decodeURIComponent(window.location.hash.replace('#', '')).toUpperCase();


function UpdateSignup({ r }: { r: Resource }) {
  const [state, setState] = useState<'idle' | 'sending' | 'done' | 'error'>('idle');
  const onSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (state === 'sending') return;
    setState('sending');
    try {
      const fd = new FormData(e.currentTarget);
      fd.append('fi-sender-fullName', '자료실 업데이트 구독');
      fd.append('fi-select-topic', 'Resource update');
      fd.append('fi-text-message', `${r.id} ${r.title} — 업데이트 버전 안내 신청 (수집·이용 동의, 국외 이전 동의, 처리방침 2026-12-02)`);
      // @ts-ignore
      const forminit = new window.Forminit();
      const { error } = await forminit.submit('f8o6b32oaof', fd);
      setState(error ? 'error' : 'done');
    } catch {
      setState('error');
    }
  };
  if (state === 'done') {
    return <div className="rs-sub rs-sub--done">등록됐어요. 새 버전이 나오면 메일로 알려 드릴게요.</div>;
  }
  return (
    <form className="rs-sub" onSubmit={onSubmit}>
      <div className="rs-sub__title">업데이트 버전 받기 <span className="rs-muted">(선택)</span></div>
      <p className="rs-sub__desc">새 버전이 나오면 메일로 알려 드려요. 입력하지 않아도 위에서 바로 내려받을 수 있어요.</p>
      <div className="rs-sub__row">
        <input type="email" name="fi-sender-email" required placeholder="you@brand.com" aria-label="메일 주소" />
        <button type="submit" className="rs-btn" disabled={state === 'sending'}>{state === 'sending' ? '보내는 중…' : '받아 보기'}</button>
      </div>
      <div className="consent">
        <label>
          <input type="checkbox" required />
          <span>[필수] 개인정보 수집·이용에 동의합니다.
            <small>항목: 메일 주소 · 목적: 무료 양식 업데이트 버전 안내 · 보유: 수신 거부 시까지(최대 2년, 이후 파기). 동의하지 않으면 안내를 받을 수 없지만 다운로드에는 영향이 없습니다.</small></span>
        </label>
        <label>
          <input type="checkbox" required />
          <span>[필수] 개인정보 국외 이전에 동의합니다.
            <small>이전받는 자: Forminit(영국) · 국가: 아일랜드 · 시기·방법: 신청 즉시 암호화 전송 · 보유: 위와 같음. 동의하지 않으면 saw@saw-brandbuilder.com 으로 직접 신청할 수 있습니다.</small></span>
        </label>
        <a href="/privacy/">개인정보 처리방침 보기</a>
      </div>
      {state === 'error' && <p className="rs-sub__err">전송에 실패했어요. 잠시 후 다시 시도해 주세요.</p>}
    </form>
  );
}

function Detail({ r }: { r: Resource }) {
  return (
    <section className="container rs-detail">
      <a href="#" className="rs-back" onClick={(e) => { e.preventDefault(); history.pushState(null, '', window.location.pathname); window.dispatchEvent(new HashChangeEvent('hashchange')); }}>← 자료실</a>
      <div className="rs-detail__grid">
        <div className="rs-detail__thumb"><img src={r.thumb} alt={`${r.title} 미리보기`} /></div>
        <div className="rs-detail__info">
          <div className="rs-card__top">
            <span className="rs-card__cat"><i />{r.category}</span>
            <span className="rs-mono rs-muted">{r.id} · {r.date}</span>
          </div>
          <h1 className="rs-detail__title">{r.title}</h1>
          <p className="rs-detail__desc">{r.description}</p>
          {r.points.length > 0 && (
            <ul className="rs-detail__points">{r.points.map((p) => <li key={p}>{p}</li>)}</ul>
          )}
          <div className="rs-detail__dl">
            <span className="rs-mono rs-muted">{r.format} · {r.size}</span>
            <a className="rs-btn rs-btn--lg" href={r.file} download={r.downloadName} onClick={() => countDownload(r.id, r.format)}>{r.extra ? `${r.format} 다운로드 ↓` : '다운로드 ↓'}</a>
          </div>
          {r.extra && (
            <div className="rs-detail__dl">
              <span className="rs-mono rs-muted">{r.extra.format} · {r.extra.size}</span>
              <a className="rs-btn rs-btn--lg" href={r.extra.file} download={r.extra.downloadName} onClick={() => r.extra && countDownload(r.id, r.extra.format)}>{r.extra.format} 다운로드 ↓</a>
            </div>
          )}
          {SIGNUP_ENABLED && <UpdateSignup r={r} />}
          <p className="rs-detail__note">기본값은 온라인 브랜드 기준 예시값이며, 실제 기간은 품목·수량·원단에 따라 다릅니다. 자유롭게 고쳐 쓰셔도 됩니다.<br />문의 <a href="mailto:saw@saw-brandbuilder.com">saw@saw-brandbuilder.com</a></p>
        </div>
      </div>
    </section>
  );
}

export default function ResourcesPage() {
  const [openId, setOpenId] = useState(idFromHash());
  const [contactOpen, setContactOpen] = useState(false);
  useEffect(() => {
    const onHash = () => { setOpenId(idFromHash()); window.scrollTo(0, 0); };
    window.addEventListener('hashchange', onHash);
    return () => window.removeEventListener('hashchange', onHash);
  }, []);
  const open = resources.find((r) => r.id === openId);

  return (
    <>
      <header className="rs-nav">
        <div className="container rs-nav__inner">
          <a href="/" className="logo" aria-label="S A W brandbuilder 홈">
            <img src="/logo_light.svg" alt="S A W brandbuilder" className="rs-logo" />
          </a>
          <nav className="rs-nav__menu">
            <a href="/" className="rs-nav__link">Home</a>
            <a href="/resources/" className="rs-nav__link is-active">Resources</a>
            <a href="/blog/" className="rs-nav__link">Blog</a>
            <a href="/#contact" className="rs-nav__cta" onClick={(e) => { e.preventDefault(); setContactOpen(true); }}>Contact</a>
          </nav>
        </div>
      </header>

      <main className="rs">
        {open ? <Detail r={open} /> : (
          <>
            <section className="container rs-hero">
              <div className="rs-eyebrow">RESOURCES</div>
              <h1 className="rs-title">자료실</h1>
              <p className="rs-lead">S A W가 일하는 방식을 양식으로 정리해 무료로 나눕니다.</p>
            </section>

            <section className="container rs-grid" aria-label="자료 목록">
              {resources.map((r) => (
                <article className="rs-card" key={r.id}>
                  <a className="rs-card__thumb" href={`#${r.id.toLowerCase()}`} aria-label={`${r.title} 자세히 보기`}>
                    <img src={r.thumb} alt={`${r.title} 미리보기`} loading="lazy" />
                    <span className="rs-card__tag rs-mono">{r.format}</span>
                  </a>
                  <div className="rs-card__body">
                    <div className="rs-card__top">
                      <span className="rs-card__cat"><i />{r.category}</span>
                      <span className="rs-mono rs-muted">{r.id} · {r.date}</span>
                    </div>
                    <h2 className="rs-card__title"><a href={`#${r.id.toLowerCase()}`}>{r.title}</a></h2>
                    <p className="rs-card__desc">{r.description}</p>
                    <div className="rs-card__foot">
                      <span className="rs-mono rs-muted">{r.extra ? `${r.format} + ${r.extra.format}` : `${r.format} · ${r.size}`}</span>
                      <a className="rs-btn" href={`#${r.id.toLowerCase()}`}>{r.extra ? '자세히 →' : '다운로드 ↓'}</a>
                    </div>
                  </div>
                </article>
              ))}
            </section>
            <p className="container rs-note">
              기본값은 예시값이며 실제 기간은 품목·수량·원단에 따라 다릅니다. 문의는 <a href="mailto:saw@saw-brandbuilder.com">saw@saw-brandbuilder.com</a>
            </p>
          </>
        )}
      </main>
      <Footer />
      <ContactModal isOpen={contactOpen} onClose={() => setContactOpen(false)} />
    </>
  );
}
