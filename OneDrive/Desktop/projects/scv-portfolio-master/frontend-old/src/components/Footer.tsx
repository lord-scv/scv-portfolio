import { FiGithub, FiLinkedin, FiMail } from 'react-icons/fi'

export default function Footer() {
  return (
    <footer
      style={{
        background: 'var(--bg-secondary)',
        borderTop: '1px solid var(--border-subtle)',
        padding: '40px 0',
      }}
    >
      <div
        className="container"
        style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between', flexWrap: 'wrap', gap: 16 }}
      >
        <div style={{ display: 'flex', flexDirection: 'column', gap: 6 }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
            <span style={{ fontFamily: 'var(--font-display)', fontSize: 18, color: 'var(--text-primary)' }}>
              SCV<span style={{ color: 'var(--accent)' }}>.</span>
            </span>
            <div style={{ display: 'inline-flex', alignItems: 'center', gap: 6, background: 'rgba(255,255,255,0.03)', border: '1px solid rgba(255,255,255,0.06)', borderRadius: 99, padding: '3px 10px' }}>
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500"></span>
              </span>
              <span style={{ fontFamily: 'var(--font-mono)', fontSize: 10, color: 'var(--text-secondary)' }}>
                Available for internships
              </span>
            </div>
          </div>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 12, color: 'var(--text-secondary)', marginTop: 4 }}>
            Designed & built by Sai Chaitanya Vukkalkar — {new Date().getFullYear()}
          </p>
          <p style={{ fontFamily: 'var(--font-mono)', fontSize: 11, color: 'var(--text-secondary)' }}>
            s.vukkalkar06@gmail.com · Hyderabad, India
          </p>
        </div>

        <div style={{ display: 'flex', gap: 16 }}>
          {[
            { href: 'https://github.com/lord-scv',                      icon: FiGithub,   label: 'GitHub' },
            { href: 'https://linkedin.com/in/sai-chaitanya-vukkalkar', icon: FiLinkedin, label: 'LinkedIn' },
            { href: 'mailto:s.vukkalkar06@gmail.com',                  icon: FiMail,     label: 'Email' },
          ].map(({ href, icon: Icon, label }) => (
            <a
              key={label}
              href={href}
              aria-label={label}
              target="_blank"
              rel="noreferrer"
              style={{ color: 'var(--text-secondary)', fontSize: 18, transition: 'color 0.2s', textDecoration: 'none' }}
              onMouseEnter={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--accent)' }}
              onMouseLeave={(e) => { (e.currentTarget as HTMLAnchorElement).style.color = 'var(--text-secondary)' }}
            >
              <Icon />
            </a>
          ))}
        </div>
      </div>
    </footer>
  )
}
