import { useState } from 'react';
import { Mail, Github, Linkedin, Facebook, Instagram, Send, CheckCircle } from 'lucide-react';
import { useScrollAnimation } from '../../hooks/useScrollAnimation';
import { socialLinks } from '../../data';

export function Contact() {
  const { ref, isVisible } = useScrollAnimation();
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState<'idle' | 'sending' | 'sent' | 'error'>('idle');

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setStatus('sending');
    try {
      // Using Formspree — replace YOUR_FORM_ID with actual Formspree form ID
      const res = await fetch('https://formspree.io/f/YOUR_FORM_ID', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(form),
      });
      if (res.ok) {
        setStatus('sent');
        setForm({ name: '', email: '', message: '' });
      } else {
        setStatus('error');
      }
    } catch {
      setStatus('error');
    }
  };

  const CONTACT_LINKS = [
    { href: `mailto:${socialLinks.email}`, icon: Mail, label: 'Email', value: socialLinks.email },
    { href: socialLinks.github, icon: Github, label: 'GitHub', value: 'github.com/B1nturi' },
    { href: socialLinks.linkedin, icon: Linkedin, label: 'LinkedIn', value: 'in/jubayerlikhon' },
    { href: socialLinks.facebook, icon: Facebook, label: 'Facebook', value: 'JubayerLikhon.L' },
  ];

  return (
    <section id="contact" className="py-24 bg-surface-light-2 dark:bg-surface-dark-2">
      <div className="max-w-6xl mx-auto px-4 sm:px-6">
        <div
          ref={ref}
          className={`transition-all duration-700 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`}
        >
          <div className="mb-16 text-center">
            <p className="font-mono text-accent text-sm mb-3">// get in touch</p>
            <h2 className="font-display font-extrabold text-3xl sm:text-4xl text-surface-dark dark:text-white mb-4">
              Contact Me
            </h2>
            <p className="text-slate-500 font-body max-w-lg mx-auto">
              Have a project idea, want to collaborate, or just say hi? My inbox is always open.
            </p>
          </div>

          <div className="grid lg:grid-cols-2 gap-10">
            {/* Links */}
            <div className="space-y-4">
              <h3 className="font-display font-bold text-surface-dark dark:text-white mb-5">Find me on</h3>
              {CONTACT_LINKS.map(({ href, icon: Icon, label, value }) => (
                <a
                  key={label}
                  href={href}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex items-center gap-4 p-4 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-3/40 hover:border-accent/40 hover:bg-accent/5 transition-all group"
                >
                  <div className="w-10 h-10 rounded-xl bg-accent/10 flex items-center justify-center flex-shrink-0 group-hover:bg-accent/20 transition-colors">
                    <Icon size={18} className="text-accent" />
                  </div>
                  <div>
                    <p className="text-sm font-display font-semibold text-surface-dark dark:text-white">{label}</p>
                    <p className="text-xs font-mono text-slate-400">{value}</p>
                  </div>
                </a>
              ))}

              {/* Social icons row */}
              <div className="flex gap-3 pt-2">
                <a href={socialLinks.instagram} target="_blank" rel="noopener noreferrer"
                  className="p-3 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 text-slate-500 hover:text-accent hover:border-accent/40 transition-all">
                  <Instagram size={18} />
                </a>
              </div>
            </div>

            {/* Contact form */}
            <div className="p-6 sm:p-8 rounded-2xl border border-surface-light-3 dark:border-surface-dark-3 bg-white dark:bg-surface-dark-2">
              <h3 className="font-display font-bold text-surface-dark dark:text-white mb-6">Send a Message</h3>

              {status === 'sent' ? (
                <div className="flex flex-col items-center justify-center py-12 text-center gap-4">
                  <CheckCircle size={48} className="text-accent" />
                  <p className="font-display font-bold text-xl text-surface-dark dark:text-white">Message Sent!</p>
                  <p className="text-slate-500 font-body text-sm">I'll get back to you as soon as possible.</p>
                  <button onClick={() => setStatus('idle')} className="text-accent text-sm hover:underline">Send another</button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4">
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">Name</label>
                    <input
                      value={form.name}
                      onChange={e => setForm({ ...form, name: e.target.value })}
                      required
                      placeholder="Your name"
                      className="w-full px-4 py-2.5 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 bg-surface-light dark:bg-surface-dark-3 text-sm font-body text-surface-dark dark:text-white placeholder-slate-400 focus:outline-none focus:border-accent/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">Email</label>
                    <input
                      type="email"
                      value={form.email}
                      onChange={e => setForm({ ...form, email: e.target.value })}
                      required
                      placeholder="your@email.com"
                      className="w-full px-4 py-2.5 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 bg-surface-light dark:bg-surface-dark-3 text-sm font-body text-surface-dark dark:text-white placeholder-slate-400 focus:outline-none focus:border-accent/50 transition-colors"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-mono text-slate-400 mb-1.5">Message</label>
                    <textarea
                      value={form.message}
                      onChange={e => setForm({ ...form, message: e.target.value })}
                      required
                      rows={5}
                      placeholder="Tell me about your project or just say hi…"
                      className="w-full px-4 py-2.5 rounded-xl border border-surface-light-3 dark:border-surface-dark-3 bg-surface-light dark:bg-surface-dark-3 text-sm font-body text-surface-dark dark:text-white placeholder-slate-400 focus:outline-none focus:border-accent/50 transition-colors resize-none"
                    />
                  </div>

                  {status === 'error' && (
                    <p className="text-red-500 text-xs font-mono">
                      ⚠️ Failed to send. Set up Formspree or email me directly.
                    </p>
                  )}

                  <button
                    type="submit"
                    disabled={status === 'sending'}
                    className="w-full py-3 rounded-xl bg-accent text-surface-dark font-display font-bold text-sm hover:bg-accent-dark transition-all flex items-center justify-center gap-2 disabled:opacity-60"
                  >
                    <Send size={16} />
                    {status === 'sending' ? 'Sending…' : 'Send Message'}
                  </button>
                  <p className="text-center text-xs text-slate-400 font-mono">
                    // Replace YOUR_FORM_ID in Contact.tsx with a real{' '}
                    <a href="https://formspree.io" target="_blank" rel="noopener noreferrer" className="text-accent hover:underline">
                      Formspree
                    </a>{' '}
                    ID
                  </p>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
