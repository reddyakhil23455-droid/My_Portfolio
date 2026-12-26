import { FormEvent, useState } from 'react';
import { CheckCircle2, Code2, Github, Linkedin, Mail, Phone, Send } from 'lucide-react';
import { PROFILE } from '../data/portfolioData';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

export function ContactSection() {
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [errors, setErrors] = useState<FormErrors>({});
  const [submitted, setSubmitted] = useState(false);

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (message.trim().length < 10) {
      next.message = 'Please enter a brief message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = (e: FormEvent) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setSubmitted(false);
      return;
    }
    setSubmitted(true);
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(`${message.trim()}\n\nReply to: ${name.trim()} (${email.trim()})`);
    window.location.href = `mailto:${PROFILE.email}?subject=${subject}&body=${body}`;
  };

  return (
    <section id="contact" className="section">
      <div className="container">
        <div className="section-header">
          <p className="section-eyebrow">Contact</p>
          <h2 className="section-title">Let&apos;s Build Something Useful.</h2>
          <p className="section-subtitle">
            Open to entry-level Software Developer, Java Developer, and Backend Engineering opportunities.
          </p>
        </div>

        <div className="contact-grid">
          <div className="card" style={{ display: 'flex', flexDirection: 'column', justifyContent: 'space-between', gap: 20 }}>
            <div>
              <h3 style={{ margin: '0 0 8px', fontFamily: 'var(--font-display)' }}>Direct Contact &amp; Profiles</h3>
              <p style={{ margin: '0 0 18px', color: 'var(--text-muted)', fontSize: '0.92rem' }}>
                Reach out directly via email or phone, or inspect my code and problem-solving profiles below.
              </p>

              <div style={{ display: 'grid', gap: 12 }}>
                <a href={`mailto:${PROFILE.email}`} className="social-link" style={{ color: 'var(--text-primary)' }}>
                  <Mail size={17} color="var(--accent)" />
                  {PROFILE.email}
                </a>
                <a href={`tel:${PROFILE.phone.replace(/\s+/g, '')}`} className="social-link" style={{ color: 'var(--text-primary)' }}>
                  <Phone size={17} color="var(--accent)" />
                  {PROFILE.phone}
                </a>
                <a href={PROFILE.links.linkedin} target="_blank" rel="noreferrer" className="social-link" style={{ color: 'var(--text-primary)' }}>
                  <Linkedin size={17} color="var(--accent)" />
                  LinkedIn Profile
                </a>
                <a href={PROFILE.links.github} target="_blank" rel="noreferrer" className="social-link" style={{ color: 'var(--text-primary)' }}>
                  <Github size={17} color="var(--accent)" />
                  GitHub (@reddyakhil23455-droid)
                </a>
                <a href={PROFILE.links.hackerrank} target="_blank" rel="noreferrer" className="social-link" style={{ color: 'var(--text-primary)' }}>
                  <Code2 size={17} color="var(--accent)" />
                  HackerRank Profile
                </a>
                <a href={PROFILE.links.geeksforgeeks} target="_blank" rel="noreferrer" className="social-link" style={{ color: 'var(--text-primary)' }}>
                  <Code2 size={17} color="var(--accent)" />
                  GeeksforGeeks Profile
                </a>
              </div>
            </div>

            <div
              style={{
                padding: '12px 14px',
                borderRadius: 'var(--radius-md)',
                background: 'var(--bg-elevated)',
                border: '1px solid var(--border-subtle)',
                fontSize: '0.84rem',
                color: 'var(--text-muted)',
              }}
            >
              Based in {PROFILE.location} • Available for full-time fresher roles (2027) and internships.
            </div>
          </div>

          <form className="card form-grid" onSubmit={handleSubmit} noValidate>
            <h3 style={{ margin: 0, fontFamily: 'var(--font-display)' }}>Send a Message</h3>

            <div>
              <label htmlFor="contact-name" className="field-label">
                Name
              </label>
              <input
                id="contact-name"
                type="text"
                className="field-input"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Recruiter or Hiring Manager Name"
                aria-invalid={Boolean(errors.name)}
              />
              {errors.name && <div className="field-error">{errors.name}</div>}
            </div>

            <div>
              <label htmlFor="contact-email" className="field-label">
                Email
              </label>
              <input
                id="contact-email"
                type="email"
                className="field-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="name@company.com"
                aria-invalid={Boolean(errors.email)}
              />
              {errors.email && <div className="field-error">{errors.email}</div>}
            </div>

            <div>
              <label htmlFor="contact-message" className="field-label">
                Message
              </label>
              <textarea
                id="contact-message"
                rows={4}
                className="field-textarea"
                value={message}
                onChange={(e) => setMessage(e.target.value)}
                placeholder="Role details, interview availability, or project feedback..."
                aria-invalid={Boolean(errors.message)}
              />
              {errors.message && <div className="field-error">{errors.message}</div>}
            </div>

            {submitted && (
              <div
                role="status"
                style={{
                  display: 'flex',
                  alignItems: 'center',
                  gap: 8,
                  padding: '10px 12px',
                  borderRadius: 'var(--radius-sm)',
                  background: 'var(--success-soft)',
                  color: 'var(--success)',
                  fontSize: '0.88rem',
                }}
              >
                <CheckCircle2 size={16} />
                Validated! Opening your email client to send directly to {PROFILE.email}.
              </div>
            )}

            <button type="submit" className="btn btn-primary">
              <Send size={16} />
              Send Message
            </button>
          </form>
        </div>
      </div>
    </section>
  );
}
