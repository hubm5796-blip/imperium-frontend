'use client';

/**
 * Root-level error boundary.
 *
 * This catches errors that escape every nested route/layout, including
 * failures in the root layout itself. Because the root layout (and its
 * <html><body>) does NOT render here, this component must provide its own
 * document shell, its own font, and its own inline styling — it replaces
 * the entire page.
 *
 * See: https://nextjs.org/docs/app/api-reference/file-conventions/global-error
 */
export default function GlobalError({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <html lang="en">
      <body>
        {/* Inline styles — globals.css is not guaranteed to be loaded here. */}
        <style
          dangerouslySetInnerHTML={{
            __html: `
              * { box-sizing: border-box; margin: 0; padding: 0; }
              body {
                font-family: 'Inter', system-ui, -apple-system, sans-serif;
                background-color: #0c0b0a;
                background-image:
                  radial-gradient(ellipse 80% 50% at 50% -10%, rgba(212,175,55,0.08), transparent 60%);
                color: #f0ede5;
                min-height: 100vh;
                display: grid;
                place-items: center;
                padding: 2rem;
              }
              h1 {
                font-family: 'Cinzel', 'Times New Roman', serif;
                color: #d4af37;
                font-size: 1.8rem;
                font-weight: 700;
                margin-bottom: 0.75rem;
              }
              .card {
                max-width: 560px;
                width: 100%;
                background: rgba(29,27,23,0.72);
                backdrop-filter: blur(14px);
                border: 1px solid rgba(212,175,55,0.22);
                border-radius: 16px;
                padding: 2.5rem;
                text-align: center;
              }
              p {
                color: #b8b2a5;
                line-height: 1.6;
                margin-bottom: 1.5rem;
              }
              button {
                display: inline-flex;
                align-items: center;
                justify-content: center;
                gap: 0.5rem;
                padding: 0.8rem 1.6rem;
                min-height: 48px;
                border-radius: 10px;
                border: 1px solid transparent;
                font-family: inherit;
                font-weight: 700;
                font-size: 0.95rem;
                cursor: pointer;
                color: var(--imperium-gold);
                background: linear-gradient(135deg, #e8c563, #b8923d);
                box-shadow: 0 8px 24px -8px rgba(212,175,55,0.5);
                transition: transform 200ms ease, box-shadow 200ms ease;
              }
              button:hover {
                transform: translateY(-2px);
                box-shadow: 0 12px 32px -8px rgba(212,175,55,0.7);
              }
              button:active { transform: scale(0.97); }
            `,
          }}
        />
        <div className="card">
          <h1>Something went wrong</h1>
          <p>A fatal error took down the page. You can try reloading, or check back shortly.</p>
          <button onClick={reset}>Try again</button>
        </div>
      </body>
    </html>
  );
}
