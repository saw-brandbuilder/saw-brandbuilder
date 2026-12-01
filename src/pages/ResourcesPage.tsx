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
          <div className="rs-eyebrow">RESOURCES</div>
          <h1 className="rs-title">자료실</h1>
          <p className="rs-lead">S A W가 일하는 방식을 양식으로 정리해 무료로 나눕니다.</p>
        </section>

        <section className="container rs-grid" aria-label="자료 목록">
          {resources.map((r) => (
            <article className="rs-card" key={r.id}>
              <a className="rs-card__thumb" href={r.file} download={r.downloadName} aria-label={`${r.title} 다운로드`}>
                <img src={r.thumb} alt={`${r.title} 미리보기`} loading="lazy" />
                <span className="rs-card__tag rs-mono">{r.format}</span>
              </a>
              <div className="rs-card__body">
                <div className="rs-card__top">
                  <span className="rs-card__cat"><i style={{ background: STAGE_COLOR[r.stage] }} />{r.category}</span>
                  <span className="rs-mono rs-muted">{r.id} · {r.date}</span>
                </div>
                <h2 className="rs-card__title">{r.title}</h2>
                <p className="rs-card__desc">{r.description}</p>
                <div className="rs-card__foot">
                  <span className="rs-mono rs-muted">{r.format} · {r.size}</span>
                  <a className="rs-btn" href={r.file} download={r.downloadName}>다운로드 ↓</a>
                </div>
              </div>
            </article>
          ))}
        </section>
        <p className="container rs-note">
          기본값은 예시이며 자유롭게 고쳐 쓰셔도 됩니다. 문의는 <a href="mailto:saw@saw-brandbuilder.com">saw@saw-brandbuilder.com</a>
        </p>
      </main>
      <Footer />
    </>
  );
}
