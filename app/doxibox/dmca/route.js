import { header, footer } from '../site-document.mjs';

export const dynamic = 'force-static';

export function GET() {
  const html = `<!doctype html>
<html lang="en">
<head>
  <meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
  <title>Copyright notice | Doxibox</title><meta name="robots" content="noindex, nofollow"><meta name="theme-color" content="#101413">
  <link rel="icon" type="image/svg+xml" href="/doxibox/favicon.svg"><link rel="stylesheet" href="/doxibox/theme.css"><link rel="stylesheet" href="/doxibox/site.css"><link rel="preconnect" href="https://fonts.googleapis.com"><link rel="preconnect" href="https://fonts.gstatic.com" crossorigin><link href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@400;500;600;700;800&display=swap" rel="stylesheet">
  <script src="/doxibox/site.js" defer></script><script src="/doxibox/dmca.js" defer></script>
  <style>
    .dmca-main{padding:clamp(48px,7vw,92px) 0 96px}.dmca-wrap{max-width:900px;margin:auto}.dmca-heading{max-width:680px;margin-bottom:36px}.dmca-heading h1{font-size:clamp(2.2rem,5vw,3.5rem);line-height:1.1;letter-spacing:-.035em;margin:0 0 16px}.dmca-form{background:var(--surface);border:1px solid var(--line);border-radius:22px;padding:clamp(22px,4vw,40px);box-shadow:0 18px 48px var(--shadow)}.dmca-section+.dmca-section{border-top:1px solid var(--line);margin-top:32px;padding-top:30px}.dmca-section h2{font-size:1.1rem;margin:0 0 20px}.dmca-section>p{color:var(--muted);font-size:.9rem;margin:0 0 22px;line-height:1.6}.dmca-grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:20px}.dmca-field{display:flex;flex-direction:column;gap:8px;min-width:0}.dmca-field.full{grid-column:1/-1}.dmca-field label{color:var(--ink);font-size:.9rem;font-weight:600}.dmca-field label span{color:var(--muted);font-weight:400}.dmca-field input,.dmca-field select,.dmca-field textarea{width:100%;border:1px solid #39473f;border-radius:10px;background:#101714;color:var(--ink);font:inherit;font-size:.95rem;padding:13px 14px;outline:none}.dmca-field textarea{resize:vertical;min-height:108px}.dmca-field input::placeholder,.dmca-field textarea::placeholder{color:#819188;opacity:1}.dmca-field input:focus-visible,.dmca-field select:focus-visible,.dmca-field textarea:focus-visible{border-color:var(--primary);box-shadow:0 0 0 3px #00a97635}.dmca-check{display:flex;align-items:flex-start;gap:12px;color:#d5dfd9;font-size:.9rem;line-height:1.6;margin:0 0 16px;cursor:pointer}.dmca-check input{accent-color:var(--primary);flex:none;width:18px;height:18px;margin-top:3px}.dmca-actions{display:flex;align-items:center;gap:16px;flex-wrap:wrap}.dmca-actions button{border:0;border-radius:11px;padding:13px 22px;background:var(--primary);color:var(--on-primary);font:inherit;font-weight:700;cursor:pointer}.dmca-actions button:hover{background:var(--primary-hover)}.dmca-actions p{font-size:.83rem;color:var(--muted);margin:0}.dmca-required{color:var(--muted);font-size:.8rem;margin-top:20px}@media(max-width:600px){.dmca-main{padding:44px 0 64px}.dmca-grid{grid-template-columns:1fr;gap:18px}.dmca-field.full{grid-column:auto}.dmca-form{border-radius:17px}.dmca-actions button{width:100%}}
    /* Copyright form: layout and interaction styling only. */
    body,h1,h2,h3,.brand-wordmark{font-family:"Plus Jakarta Sans",system-ui,sans-serif}.dmca-main{background:radial-gradient(ellipse at 85% 0%,#173b2d 0%,#101413 48%);padding-top:clamp(55px,8vw,100px)}
    .dmca-wrap{max-width:960px}.dmca-heading{margin-bottom:34px}.dmca-heading .eyebrow{color:#55d7a6;margin-bottom:14px}.dmca-heading h1{font-size:clamp(38px,6vw,60px);letter-spacing:-.045em;margin:0}.dmca-form{background:#18211c;border-color:#32463a;border-radius:24px;padding:clamp(24px,5vw,52px)}
    .dmca-section h2{display:flex;align-items:center;gap:13px;margin-bottom:24px;font-size:19px;letter-spacing:-.02em}.dmca-section h2 .section-number{display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#153b2c;color:#64d3a5;font-size:12px;font-weight:700;letter-spacing:0}
    .dmca-section+.dmca-section{margin-top:38px;padding-top:36px}.dmca-grid{gap:22px}.dmca-field label{font-size:14px}.dmca-field input,.dmca-field select,.dmca-field textarea{min-height:50px;background:#101914;border-color:#405448;border-radius:12px;font-size:16px;transition:border-color .18s,box-shadow .18s}.dmca-field textarea{min-height:120px}.dmca-field input:hover,.dmca-field select:hover,.dmca-field textarea:hover{border-color:#688675}.dmca-check{border:1px solid #354c3e;background:#14221a;border-radius:12px;padding:15px;margin-bottom:12px}.dmca-check:focus-within{outline:2px solid var(--primary);outline-offset:2px}.dmca-actions button{min-height:50px;padding-inline:23px}.dmca-actions p,.dmca-required{font-size:14px}.dmca-required a{color:#6de6bb;text-decoration:underline;text-underline-offset:3px}
    @media(max-width:600px){.dmca-main{padding-top:48px}.dmca-form{padding:22px 18px;border-radius:18px}.dmca-section+.dmca-section{margin-top:28px;padding-top:28px}.dmca-grid{gap:18px}.dmca-actions{align-items:flex-start}.dmca-actions button{width:100%}}
    @media(prefers-reduced-motion:reduce){.dmca-field input,.dmca-field select,.dmca-field textarea{transition:none}}
  </style>
</head>
<body>${header('dmca')}
<main id="main" tabindex="-1"><section class="dmca-main"><div class="container dmca-wrap">
  <div class="dmca-heading"><p class="eyebrow">COPYRIGHT &amp; DMCA</p><h1>Copyright notice</h1></div>

  <form id="dmca-form" class="dmca-form" onsubmit="return false" aria-label="Copyright notice form">
    <section class="dmca-section" aria-labelledby="dmca-contact"><h2 id="dmca-contact"><span class="section-number" aria-hidden="true">01</span>Your details</h2><div class="dmca-grid">
      <div class="dmca-field"><label for="name">Full name</label><input id="name" name="name" autocomplete="name" placeholder="Your full name" required></div>
      <div class="dmca-field"><label for="email">Email address</label><input id="email" name="email" type="email" autocomplete="email" placeholder="you@example.com" required></div>
      <div class="dmca-field"><label for="phone">Phone number <span>· optional</span></label><input id="phone" name="phone" type="tel" autocomplete="tel"></div>
      <div class="dmca-field"><label for="address">Mailing address <span>· optional</span></label><input id="address" name="address" autocomplete="street-address"></div>
      <div class="dmca-field"><label for="company">Company or organization <span>· optional</span></label><input id="company" name="company" autocomplete="organization" placeholder="Organization name"></div>
      <div class="dmca-field"><label for="relationship">Your relationship to the work</label><select id="relationship" name="relationship" required><option value="" selected disabled>Select an option</option><option value="owner">Copyright owner</option><option value="agent">Authorized representative</option></select></div>
    </div></section>
    <section class="dmca-section" aria-labelledby="dmca-content"><h2 id="dmca-content"><span class="section-number" aria-hidden="true">02</span>Content details</h2><div class="dmca-grid">
      <div class="dmca-field full"><label for="work">Copyrighted work</label><input id="work" name="work" placeholder="Title of the original work" required></div>
      <div class="dmca-field full"><label for="original-url">Original work link <span>· optional</span></label><input id="original-url" name="originalUrl" type="url" placeholder="https://"></div>
      <div class="dmca-field full"><label for="reported-urls">Doxibox link or Live TV listing</label><textarea id="reported-urls" name="reportedUrls" placeholder="Enter one link or channel name per line" required></textarea></div>
      <div class="dmca-field full"><label for="details">Additional details <span>· optional</span></label><textarea id="details" name="details" placeholder="Add details that help identify the content"></textarea></div>
    </div></section>
    <section class="dmca-section" aria-labelledby="dmca-declarations"><h2 id="dmca-declarations"><span class="section-number" aria-hidden="true">03</span>Declarations</h2>
      <label class="dmca-check"><input type="checkbox" name="goodFaith" required><span>I have a good-faith belief that the reported use is not authorized by the copyright owner, its agent, or the law.</span></label>
      <label class="dmca-check"><input type="checkbox" name="accuracy" required><span>I declare under penalty of perjury that the information in this notice is accurate and that I am the copyright owner or authorized to act on the owner's behalf.</span></label>
      <div class="dmca-grid"><div class="dmca-field full"><label for="signature">Electronic signature</label><input id="signature" name="signature" autocomplete="name" placeholder="Type your full legal name" required></div></div>
    </section>
    <section class="dmca-section"><div class="dmca-actions"><button type="submit">Continue to email</button><p>Opens your email app. Press Send to submit.</p></div><p class="dmca-required">Email: <a href="mailto:doxibox@navojatech.com">doxibox@navojatech.com</a></p></section>
    <p class="dmca-required">When you send the email, we use your details to investigate and may share relevant information with the affected party as described in our <a href="/policy">Privacy Policy</a>. If the draft is incomplete, email the full notice directly.</p>
  </form>
  <p class="dmca-required">We may request more information or restrict access. Repeated infringement may lead to account termination. If you believe we removed your listing in error, email <a href="mailto:doxibox@navojatech.com">doxibox@navojatech.com</a> with the listing details and reason for review. See our <a href="/terms">Terms and Conditions</a>.</p>
</div></section></main>${footer()}</body></html>`;
  return new Response(html, { headers: { 'Content-Type': 'text/html; charset=utf-8' } });
}
