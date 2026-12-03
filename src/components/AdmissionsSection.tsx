import React, { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'motion/react';
import { ArrowUpRight, CheckCircle2, Compass, Send, Sparkles } from 'lucide-react';
import { ACADEMY, IMG, PROGRAMS } from '../data/academyData';
import { Img } from './ui/Img';

interface Props {
  selectedProgramId: string;
}

const field =
  'mt-1 w-full rounded-xl border border-line bg-page px-3.5 py-2.5 text-[16px] text-ink outline-none transition-colors placeholder:text-faint focus:border-ink';
const labelCls = 'block text-[14px] font-semibold text-muted';

function Choice<T extends string>({
  options,
  value,
  onChange,
  label,
}: {
  options: readonly T[];
  value: T;
  onChange: (v: T) => void;
  label: string;
}) {
  return (
    <div role="radiogroup" aria-label={label} className="mt-1 flex gap-1 rounded-full bg-page p-1">
      {options.map((o) => (
        <button
          key={o}
          type="button"
          role="radio"
          aria-checked={value === o}
          onClick={() => onChange(o)}
          className="relative flex-1 rounded-full px-2 py-1.5 text-[14px] font-semibold"
        >
          {value === o && (
            <motion.span layoutId={`pill-${label}`} className="absolute inset-0 rounded-full bg-ink" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />
          )}
          <span className={`relative ${value === o ? 'text-white' : 'text-ink/60'}`}>{o}</span>
        </button>
      ))}
    </div>
  );
}

export const AdmissionsSection: React.FC<Props> = ({ selectedProgramId }) => {
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [programId, setProgramId] = useState(selectedProgramId);
  const [exam, setExam] = useState<'NEET' | 'JEE'>('NEET');
  const [wing, setWing] = useState<'Boys' | 'Girls'>('Boys');
  const [sent, setSent] = useState(false);

  useEffect(() => setProgramId(selectedProgramId), [selectedProgramId]);

  const submit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name.trim() || !phone.trim()) return;
    setSent(true);
  };

  const program = PROGRAMS.find((p) => p.id === programId);

  return (
    <section id="admissions" className="mx-auto max-w-[1240px] px-4 py-16 sm:px-8 sm:py-20">
      <div className="grid gap-4 md:grid-cols-2 md:gap-5">
        {/* Left: image card */}
        <motion.article
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, ease: [0.22, 1, 0.36, 1] }}
          className="group relative min-h-[460px] overflow-hidden rounded-[24px] bg-maroon text-white"
        >
          <Img
            src={IMG.counselling}
            alt="Ribat mentor in conversation with a student and parents"
            className="absolute inset-0 h-full w-full object-cover transition-transform duration-[1.4s] group-hover:scale-105"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-maroon via-maroon/60 to-maroon/10" />
          <div className="absolute inset-x-0 bottom-0 p-6 sm:p-8">
            <Compass className="h-4 w-4 text-white/80" />
            <h2 className="display mt-3 text-[2.2rem] sm:text-[2.6rem]">
              Admissions
              <br />
              <span className="text-white/60">now open.</span>
            </h2>
            <p className="mt-3 max-w-[38ch] text-[16px] leading-relaxed text-white/75">
              Separate boys' and girls' wings · {ACADEMY.city}. Share a few details and our
              admissions team will call you back.
            </p>
            <a
              href="#programs"
              className="mt-5 inline-flex items-center gap-1 rounded-full bg-white px-4 py-2 text-[15px] font-semibold text-ink transition-colors hover:bg-leaf hover:text-white"
            >
              Compare programs <ArrowUpRight className="h-3.5 w-3.5" />
            </a>
          </div>
        </motion.article>

        {/* Right: form card */}
        <motion.article
          initial={{ opacity: 0, y: 60 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.9, delay: 0.12, ease: [0.22, 1, 0.36, 1] }}
          className="relative overflow-hidden rounded-[24px] bg-surface p-6 sm:p-8"
        >
          <div
            aria-hidden="true"
            className="loop-spin pointer-events-none absolute -top-24 -right-24 h-72 w-72 rounded-full bg-gradient-to-br from-leaf via-gold to-maroon/40 opacity-50 blur-3xl"
          />
          <AnimatePresence mode="wait">
            {sent ? (
              <motion.div
                key="done"
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                className="relative flex h-full min-h-[400px] flex-col items-center justify-center text-center"
              >
                <CheckCircle2 className="h-10 w-10 text-emerald-soft" />
                <h3 className="display mt-4 text-[2rem]">Request received.</h3>
                <p className="mt-2 max-w-[36ch] text-[16px] text-muted">
                  Thank you, {name}. We'll call {phone} about the {program?.label} ({exam} ·{' '}
                  {wing}' wing).
                </p>
                <button
                  type="button"
                  onClick={() => {
                    setSent(false);
                    setName('');
                    setPhone('');
                  }}
                  className="mt-6 rounded-full bg-ink px-5 py-2 text-[15px] font-semibold text-white"
                >
                  Send another
                </button>
              </motion.div>
            ) : (
              <motion.form key="form" onSubmit={submit} exit={{ opacity: 0 }} className="relative space-y-4">
                <div>
                  <Sparkles className="h-4 w-4 text-muted" />
                  <h2 className="display mt-3 text-[2.2rem] sm:text-[2.6rem]">
                    Request a<br />
                    <span className="text-ghost">callback.</span>
                  </h2>
                </div>
                <div className="grid gap-3 sm:grid-cols-2">
                  <label className="block">
                    <span className={labelCls}>Student name *</span>
                    <input required value={name} onChange={(e) => setName(e.target.value)} placeholder="Full name" className={field} />
                  </label>
                  <label className="block">
                    <span className={labelCls}>Phone / WhatsApp *</span>
                    <input required type="tel" value={phone} onChange={(e) => setPhone(e.target.value)} placeholder="+91" className={field} />
                  </label>
                </div>
                <label className="block">
                  <span className={labelCls}>Program</span>
                  <select value={programId} onChange={(e) => setProgramId(e.target.value)} className={field}>
                    {PROGRAMS.map((p) => (
                      <option key={p.id} value={p.id}>
                        {p.grades} — {p.label}
                      </option>
                    ))}
                  </select>
                </label>
                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <span className={labelCls}>Target exam</span>
                    <Choice label="exam" options={['NEET', 'JEE'] as const} value={exam} onChange={setExam} />
                  </div>
                  <div>
                    <span className={labelCls}>Wing</span>
                    <Choice label="wing" options={['Boys', 'Girls'] as const} value={wing} onChange={setWing} />
                  </div>
                </div>
                <button
                  type="submit"
                  className="mt-2 inline-flex w-full items-center justify-center gap-2 rounded-full bg-ink px-5 py-3 text-[15px] font-semibold text-white transition-colors hover:bg-emerald"
                >
                  <Send className="h-3.5 w-3.5" /> Request callback
                </button>
              </motion.form>
            )}
          </AnimatePresence>
        </motion.article>
      </div>
    </section>
  );
};
