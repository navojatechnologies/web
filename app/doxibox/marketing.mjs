import { icon, brandMark } from './site-icons.mjs';
import { siteConfig } from './site-config.mjs';

const play = 'https://play.google.com/store/apps/details?id=com.doxibox';
const badge = () => `<a class="play-badge" href="${play}" aria-label="Get Doxibox on Google Play"><img src="/doxibox/google-play-badge.svg" alt="Get it on Google Play" width="190" height="56"></a>`;
const navLinks = [['/', 'Home'], ['/features', 'Features'], ['/about', 'About'], ['/faq', 'FAQ'], ['/contact', 'Contact'], ['/dmca', 'DMCA']];

export function marketingHeader(page) {
 const links = navLinks.map(([href, label]) => `<a href="${href}"${(page === 'home' ? href === '/' : href === `/${page}`) ? ' aria-current="page"' : ''}>${label}</a>`).join('');
 return `<a class="skip-link" href="#main">Skip to content</a><header class="site-header marketing-header"><div class="container nav-bar"><a href="/" class="brand" aria-label="Doxibox home"><span class="brand-mark">${brandMark()}</span><span class="brand-wordmark">Doxibox<span class="brand-dot">.</span></span></a><nav class="desktop-nav" aria-label="Main navigation">${links}</nav><a class="nav-download" href="${play}">Download <span aria-hidden="true">↗</span></a><details class="mobile-menu"><summary aria-label="Toggle navigation"><span class="menu-lines" aria-hidden="true"></span><span>Menu</span></summary><nav aria-label="Mobile navigation">${links}</nav></details></div></header>`;
}

export function marketingFooter() {
 return `<footer class="landing-footer"><div class="container landing-footer-inner"><div><a href="/" class="brand" aria-label="Doxibox home"><span class="brand-mark">${brandMark()}</span><span class="brand-wordmark">Doxibox<span class="brand-dot">.</span></span></a><p>Made by Navoja Technologies.</p></div><nav aria-label="Footer navigation"><a href="${siteConfig.origin}/policy">Privacy Policy</a><a href="${siteConfig.termsUrl}">Terms and Conditions</a><a href="/dmca">DMCA</a><a href="mailto:${siteConfig.supportEmail}">Support</a></nav></div></footer>`;
}

const featureData = [
 ['play','Short Series','Watch short episodes.'],
 ['phone','Video Player','Play videos on your phone.'],
 ['share','Share by Link','Share with one link.'],
 ['globe','Spaces','Create or follow Spaces.'],
];
const screens = [
 ['series','Short Series','Illustrative short series screen'],
 ['spaces','Spaces','Illustrative Spaces screen'],
 ['home','Share a link','Illustrative link and video screen'],
];
function card([name,title,text]) { return `<article class="landing-feature"><span class="landing-feature-icon">${icon(name)}</span><h3>${title}</h3><p>${text}</p></article>`; }
export function landingPage() {
 return `<section class="landing-hero"><div class="container landing-hero-grid"><div class="landing-hero-copy"><p class="landing-kicker"><span></span> FOR ANDROID</p><h1>Watch, play and share <em>in one app.</em></h1><p>Short series, videos and Spaces—together in Doxibox.</p><div class="landing-hero-actions">${badge()}<span>Available for Android</span></div></div><div class="landing-hero-visual"><div class="landing-orbit orbit-a"></div><div class="landing-orbit orbit-b"></div><figure class="landing-phone landing-demo-hero"><img src="/doxibox/demo/series.jpg" alt="Illustrative Doxibox short series screen with demo content" width="608" height="1080" fetchpriority="high"></figure><span class="landing-side-label">YOUR STORIES. YOUR SPACE.</span></div></div></section>
 <section class="landing-section landing-features" id="features"><div class="container"><div class="landing-section-head"><p class="landing-kicker">MADE FOR YOUR EVERYDAY</p><h2>More ways to enjoy your content.</h2></div><div class="landing-feature-grid">${featureData.map(card).join('')}</div></div></section>
 <section class="landing-section landing-gallery-section" id="screenshots"><div class="container"><div class="landing-section-head gallery-heading"><div><p class="landing-kicker">A LOOK INSIDE</p><h2>Your app, at a glance.</h2></div><p>Swipe to explore →</p></div><div class="landing-gallery" role="region" aria-label="App screenshots" tabindex="0">${screens.map(([file,title,alt])=>`<figure class="landing-shot"><div><img src="/doxibox/demo/${file}.jpg" alt="${alt} with demo content" width="608" height="1080" loading="lazy" decoding="async"></div><figcaption>${title}</figcaption></figure>`).join('')}</div></div></section>
 <section class="landing-section landing-steps-section"><div class="container"><div class="landing-section-head"><p class="landing-kicker">GET STARTED</p><h2>Three steps to your space.</h2></div><div class="landing-steps">${[['01','Install Doxibox','Get the app on Google Play.'],['02','Open or create a Space','Discover content or make a space of your own.'],['03','Share a link','Share a file or series with others.']].map(([n,title,text])=>`<article><span>${n}</span><h3>${title}</h3><p>${text}</p></article>`).join('')}</div></div></section>
 <section class="landing-final"><div class="container landing-final-inner"><div><p class="landing-kicker">READY WHEN YOU ARE</p><h2>Make room for more.</h2><p>Watch, play and share with Doxibox.</p>${badge()}</div><div class="landing-qr"><img src="/doxibox/play-qr.svg" alt="QR code linking to Doxibox on Google Play" width="120" height="120" loading="lazy"><span>Scan to get the app</span></div></div></section>`;
}
export function stickyDownload() {
 return `<aside class="android-download" aria-label="Get the Doxibox app" hidden><img src="/doxibox/favicon.svg" alt="" width="36" height="36"><span><strong>Doxibox</strong><small>Watch, play &amp; share</small></span><a href="${play}">Get the app</a><button type="button" aria-label="Close download bar">×</button></aside>`;
}

export function secondaryPage(page) {
 const intro = (eyebrow, title, description) => `<section class="landing-secondary-intro"><div class="container"><p class="landing-kicker">${eyebrow}</p><h1>${title}</h1><p>${description}</p></div></section>`;
 if (page === 'features') return intro('EXPLORE DOXIBOX','Everything in one place.','Discover what you can do in the Doxibox app.') + `<section class="landing-section"><div class="container"><div class="landing-feature-grid">${featureData.map(card).join('')}</div></div></section>`;
 if (page === 'about') return intro('ABOUT DOXIBOX','Stories, videos and Spaces.','Doxibox brings watching, playing and sharing together on Android.') + `<section class="landing-section"><div class="container landing-prose"><h2>Made by Navoja Technologies.</h2><p>Built for the things you want to watch and share.</p>${badge()}</div></section>`;
 if (page === 'faq') {
  const questions=[['What is Doxibox?','Doxibox is an Android app for short series, videos and sharing.'],['What is a Space?','A Space is a page for creators or communities. You can create or subscribe to one.'],['Can I play videos from my phone?','Yes. You can open supported videos stored on your phone.'],['How do I share content?','Use a sharing link for supported files or series.'],['How do I contact support?','Email <a href="mailto:support@navojatech.com">support@navojatech.com</a>.'],['How can I delete my account?','Use the in-app account deletion option or contact support.']];
  return intro('NEED A HAND?','Frequently asked questions.','A few answers about Doxibox.') + `<section class="landing-section"><div class="container landing-faq">${questions.map(([question,answer])=>`<details><summary>${question}<span aria-hidden="true">+</span></summary><p>${answer}</p></details>`).join('')}</div></section>`;
 }
 if (page === 'contact') return intro('CONTACT','We’re here to help.','Get in touch with the Doxibox team.') + `<section class="landing-section"><div class="container landing-prose"><h2>Need support?</h2><p>Email us at <a href="mailto:${siteConfig.supportEmail}">${siteConfig.supportEmail}</a>.</p><p>For privacy questions, email <a href="mailto:${siteConfig.privacyEmail}">${siteConfig.privacyEmail}</a>.</p></div></section>`;
 throw new Error(`Unknown marketing page: ${page}`);
}
