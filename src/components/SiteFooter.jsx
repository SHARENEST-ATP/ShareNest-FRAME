import Icon from '../lib/Icon.jsx'
import { SOCIALS } from '../constants.js'

/* Evaluated once at module load: calling Date() during render is impure. */
const YEAR = new Date().getFullYear()

export default function SiteFooter() {
  return (
    <footer className="site-footer">
      <div className="footer-top">
        <div className="footer-brand">
          <div className="brand-icon">
            <img src="/logo-mark.png" alt="ShareNest" width="44" height="44" />
          </div>
          <div>
            <div className="footer-name">
              Share<span>Nest</span>
            </div>
            <p>
              Borrow what you need. Share what you have.
              <br />
              Nurturing community, one request at a time.
            </p>
          </div>
        </div>

        <div className="footer-social-block">
          <span className="footer-label">FOLLOW SHARENEST</span>
          <div className="footer-socials">
            {SOCIALS.map((s) => (
              <a
                key={s.id}
                className="footer-social"
                href={s.url}
                target="_blank"
                rel="noopener noreferrer"
                aria-label={`ShareNest on ${s.label}`}
                title={`${s.label} ${s.handle}`}
              >
                <Icon name={s.id} size={17} />
                <span>{s.label}</span>
                <Icon name="external-link" size={13} className="ext" />
              </a>
            ))}
          </div>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {YEAR} ShareNest · Team CS-30, Informatics Institute of Technology</span>
        <span className="footer-made">Built for the Agile Team Project</span>
      </div>
    </footer>
  )
}
