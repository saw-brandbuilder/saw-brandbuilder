import Footer from '../components/layout/Footer';
import { resources } from '../data/resources';

const STAGE_COLOR: Record<string, string> = {
  plan: '#92A3B6', sample: '#A2B69F', mat: '#D6B882', prod: '#C6886C', ship: '#5E646C',
};

export default function ResourcesPage() {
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
            <a href="mailto:saw@saw-brandbuilder.com" className="rs-nav__cta">Contact</a>
          </nav>
        </div>
      </header>

      <main className="rs">
        <section className="container rs-hero">
          <div className="rs-eyebrow">RESOURCES — 자료실</div>
          <h1 className="rs-title">브랜드 실무에 바로 쓰는 양식</h1>
          <p className="rs-lead">
            S A W가 일하는 방식을 양식으로 정리해 무료로 나눕니다.<br />
            새 자료는 이 페이지에 차례로 쌓입니다.
          </p>
          <div className="rs-stripe" aria-hidden="true">
            <i style={{ flex: 1, background: '#92A3B6' }} /><i style={{ flex: 2, background: '#A2B69F' }} />
            <i style={{ flex: 1, background: '#D6B882' }} /><i style={{ flex: 2, background: '#C6886C' }} />
            <i style={{ flex: 1, background: '#5E646C' }} />
          </div>
        </section>

        <section className="container rs-list" aria-label="자료 목록">
          <div className="rs-list__head">
            <span>NO.</span><span>자료</span><span>형식</span><span />
          </div>
          {resources.map((r) => (
            <article className="rs-item" key={r.id}>
              <div className="rs-item__meta">
                <span className="rs-mono">{r.id}</span>
                <span className="rs-mono rs-muted">{r.date}</span>
              </div>
              <div className="rs-item__body">
                <span className="rs-chip" style={{ borderColor: STAGE_COLOR[r.stage] }}>
                  <i style={{ background: STAGE_COLOR[r.stage] }} />{r.category}
                </span>
                <h2 className="rs-item__title">{r.title}</h2>
                <p className="rs-item__desc">{r.description}</p>
                <ul className="rs-item__points">
                  {r.points.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
              <div className="rs-item__format">
                <span className="rs-mono">{r.format}</span>
                <span className="rs-mono rs-muted">{r.size}</span>
              </div>
              <div className="rs-item__action">
                <a className="rs-btn" href={r.file} download={r.downloadName}>다운로드 ↓</a>
              </div>
            </article>
          ))}
          <p className="rs-note">
            양식은 자유롭게 고쳐 쓰셔도 됩니다. 기본값은 예시이며, 품목·수량·원단에 따라 기간은 달라집니다.<br />
            양식에 대한 질문이나 생산 상담은 <a href="mailto:saw@saw-brandbuilder.com">saw@saw-brandbuilder.com</a> 으로 보내 주세요.
          </p>
        </section>
      </main>
      <Footer />
    </>
  );
}
