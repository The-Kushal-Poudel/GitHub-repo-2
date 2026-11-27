import Container from "../common/Container";

export default function TechStack({ techStack }) {
  const renderGroup = (group, index, duplicate = false) => (
    <article key={`${group.name}-${duplicate ? "copy" : "original"}`} className="stack-gallery-card">
      <div className="stack-card-index">0{index + 1} / 0{techStack.groups.length}</div>
      <h3>{group.name}<span className="stack-card-dot">.</span></h3>
      <div className="stack-card-items">
        {group.items.map((item) => <span key={item}>{item}</span>)}
      </div>
    </article>
  );

  return (
    <section id="skills" className="stack-reference-section">
      <Container>
        <div className="stack-reference-frame">
          <div className="stack-reference-header">
            <div>
              <p className="section-tech-label">03 / {techStack.label}</p>
              <span className="section-script-title">Toolset</span>
              <h2>THE TOOLS<br />BEHIND THE WORK.</h2>
            </div>
            <p>
              A practical stack for shipping complete products — backend-heavy by preference, full-stack by habit.
            </p>
          </div>

          <div className="stack-gallery-shell" tabIndex="0" aria-label="Technology categories. Scroll horizontally to explore.">
            <div className="stack-gallery-rail">
              <div className="stack-marquee-group">{techStack.groups.map((group, i) => renderGroup(group, i))}</div>
              <div className="stack-marquee-group" aria-hidden="true">{techStack.groups.map((group, i) => renderGroup(group, i, true))}</div>
            </div>
          </div>

          <div className="stack-reference-footer">
            <span>EXPLORE / TOOLSET / 2026</span>
            <span>HOVER TO PAUSE · DRAG OR SCROLL ON MOBILE</span>
          </div>
        </div>
      </Container>
    </section>
  );
}
