import Link from 'next/link';

export default function AuthShell({
  eyebrow,
  title,
  description,
  children,
}: {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}) {
  return (
    <main className="auth-page">
      <section className="auth-hero">
        <Link className="auth-brand light" href="/">
          <span>φ</span>
          <strong>
            Física <em>Resolvida</em>
          </strong>
        </Link>
        <div className="auth-copy">
          <p className="eyebrow">ACERVO DE FÍSICA</p>
          <h1>Questões resolvidas passo a passo.</h1>
          <p>
            ENEM, ITA, IME, FUVEST, UNICAMP e muito mais, com gabarito conferido
            e resolução no formato do quadro.
          </p>
          <div className="auth-stats">
            <span>
              <b>4.117</b> questões
            </span>
            <span>
              <b>100%</b> com resolução
            </span>
            <span>
              <b>28+</b> bancas
            </span>
          </div>
        </div>
        <Link href="/acervo" style={{ color: '#cbd8de', fontWeight: 700 }}>
          ← Explorar o acervo público
        </Link>
      </section>
      <section className="login-card">
        <div className="secure-mark" aria-hidden="true">
          φ
        </div>
        <p className="eyebrow">{eyebrow}</p>
        <h2>{title}</h2>
        <p>{description}</p>
        {children}
      </section>
    </main>
  );
}
