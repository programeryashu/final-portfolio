import { Reveal } from './Reveal'
import { Magnetic } from './Magnetic'

/**
 * Experience & Leadership: showcases professional experience and leadership roles.
 * Cards use the design system tokens (peach accent on dark bg) with optional
 * theming support. Leadership cards may reference org colors via CSS variables.
 */
export function Experience() {
  return (
    <section id="experience" className="section experience" aria-label="Experience & leadership">
      <div className="container">
        <Reveal>
          <p className="kicker">03 — experience</p>
        </Reveal>
        <Reveal delay={80}>
          <h2 className="display experience__title">
            EXPERIENCE <em>& leadership.</em>
          </h2>
        </Reveal>

        <div className="experience__grid">
          {/* AWS Leadership card - official branding */}
          <Reveal delay={400} className="experience__card experience__card--aws">
            <Magnetic strength={0.12}>
              <div className="experience__card-inner">
                <div className="experience__card-head experience__card-head--aws">
                  <div
                    className="experience__card-org experience__card-org--aws"
                    aria-label="AWS Student Builder Group logo"
                  >
                    <svg
                      width="24"
                      height="24"
                      viewBox="0 0 24 24"
                      fill="currentColor"
                      aria-hidden="true"
                    >
                      <path d="M12 2c5.523 0 10 4.477 10 10s-4.477 10-10 10S2 17.523 2 12 6.477 2 12 2Zm.991 5.458-3.357 1.625L12 9.606l2.646 1.355 1.406-3.07 3.55-1.77L13 5.732l1.066 1.825L12 9.606z" />
                    </svg>
                    AWS Student Builder Group
                  </div>
                  <div className="experience__card-title">
                    <h3 className="experience__card-role">Tech Lead</h3>
                    <p className="experience__card-period">Aug 2024 – Present</p>
                  </div>
                </div>

                <div className="experience__card-body">
                  <p className="experience__card-desc">
                    Led a student community of 40+ members at DPG College, Gurugram, focused on
                    cloud technology education and technical skill development.
                  </p>
                </div>

                <ul className="experience__card-responsibilities">
                  <li>Technical leadership for cloud technology learning initiatives and hands-on workshops</li>
                  <li>Student community building — onboarding, mentorship, and peer learning sessions</li>
                  <li>Organizing technical events, cloud study jams, and collaborative development projects</li>
                  <li>Mentoring junior members on AWS services, architecture best practices, and career growth</li>
                  <li>Facilitating collaborative development of cloud-based projects and prototypes</li>
                </ul>
              </div>
            </Magnetic>
          </Reveal>
        </div>
      </div>
    </section>
  )
}