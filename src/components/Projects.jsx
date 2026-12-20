import { useRef } from "react";
import { Link } from "react-router-dom";
import { projects, techSkill } from "../data";
import { gsap, ScrollTrigger, useGSAP, MOTION } from "../motion/gsap";
import { useSignalSweep } from "../motion/SignalSweep";

export default function Projects({ selected, onToggle }) {
  const sectionRef = useRef(null);
  const any = selected.size > 0;
  const { sweep } = useSignalSweep();

  // Light each row's open button while that project is in the reading band.
  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add(MOTION, () => {
        const routes = gsap.utils.toArray(".route", sectionRef.current);
        const triggers = routes.map((route) =>
          ScrollTrigger.create({
            trigger: route,
            start: "top 65%",
            end: "bottom 35%",
            onToggle: (self) => route.classList.toggle("in-view", self.isActive),
          })
        );
        return () => {
          triggers.forEach((st) => st.kill());
          routes.forEach((route) => route.classList.remove("in-view"));
        };
      });
      return () => mm.revert();
    },
    { scope: sectionRef }
  );

  return (
    <section id="projects" ref={sectionRef}>
      <h2 className="sec-title reveal">selected_projects</h2>

      {projects.map((p) => {
        const match = any && p.skills.some((s) => selected.has(s));
        // Static className: useReveal adds .visible imperatively and React must not drop it.
        const state = match ? "lit" : any ? "dim" : undefined;
        return (
          <div className="route reveal" data-state={state} id={`project-${p.id}`} key={p.id}>
            <span className="port">{p.num}</span>
            <div>
              <h3>
                <a href={p.live} target="_blank" rel="noopener noreferrer" className="nm">
                  {p.title}
                </a>
              </h3>
              <span className="tag">{p.tag}</span>
              <p className="ds">{p.desc}</p>
              {p.proof ? (
                <ul className="proof">
                  {p.proof.map(([value, label]) => (
                    <li key={label}><b>{value}</b>{label}</li>
                  ))}
                </ul>
              ) : null}
              <ul className="tech">
                {p.tech.map((t) => {
                  const id = techSkill[t];
                  const on = id && selected.has(id);
                  return (
                    <li key={t} className={on ? "lit" : undefined}>
                      {id ? (
                        <button type="button" aria-pressed={on} onClick={() => onToggle(id)}>{t}</button>
                      ) : (
                        t
                      )}
                    </li>
                  );
                })}
              </ul>
            </div>
            <div className="links">
              <a href={p.live} target="_blank" rel="noopener noreferrer" className="open-link">
                open &#8599;
              </a>
              {p.repo ? (
                <a href={p.repo} target="_blank" rel="noopener noreferrer">
                  source &#8599;
                </a>
              ) : null}
            </div>
          </div>
        );
      })}

      <div className="catalog-cta reveal">
        <Link to="/work" className="catalog-btn" onClick={sweep}>
          view all work <span className="catalog-arrow">&#8594;</span>
        </Link>
      </div>
    </section>
  );
}
