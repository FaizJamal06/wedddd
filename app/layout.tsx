import type { Metadata, Viewport } from 'next';
import { Amiri, Amita, Aref_Ruqaa, Fraunces, Kavivanar, Noto_Serif_Devanagari, Noto_Serif_Tamil, Pinyon_Script } from 'next/font/google';
import { wedding } from '@/content/wedding';
import { stops, themeCss } from '@/lib/theme';
import { listSlots } from '@/lib/assets';
import { ornamentCss } from '@/components/art/ornaments';
import 'lenis/dist/lenis.css';
import './globals.css';

// Headings, body and labels: one variable family (opsz does the work). Names only: Pinyon Script.
const fraunces = Fraunces({ subsets: ['latin'], axes: ['opsz', 'SOFT'], style: ['normal', 'italic'], display: 'swap', variable: '--font-fraunces' });
const pinyon = Pinyon_Script({ weight: '400', subsets: ['latin'], display: 'swap', variable: '--font-script' });

// Language fonts: never preloaded. They're only referenced under :lang(hi|ta|ar) and their @font-face rules carry a
// unicode-range, so the browser fetches one only once text in that language is on screen.
const deva = Noto_Serif_Devanagari({ subsets: ['devanagari'], display: 'swap', preload: false, variable: '--font-deva' });
const tamil = Noto_Serif_Tamil({ subsets: ['tamil'], display: 'swap', preload: false, variable: '--font-tamil' });
const amiri = Amiri({ weight: ['400', '700'], subsets: ['arabic'], display: 'swap', preload: false, variable: '--font-arabic' });

// Calligraphic faces for the couple's names only, the counterpart of Pinyon in each script. Same lazy rule as above.
const namesDeva = Amita({ weight: '400', subsets: ['devanagari'], display: 'swap', preload: false, variable: '--font-names-deva' });
const namesTamil = Kavivanar({ weight: '400', subsets: ['tamil'], display: 'swap', preload: false, variable: '--font-names-tamil' });
const namesArabic = Aref_Ruqaa({ weight: '400', subsets: ['arabic'], display: 'swap', preload: false, variable: '--font-names-ar' });

// next/font's metric-matched fallbacks are local system fonts (Times New Roman, Arial) with no unicode-range, and some
// carry Arabic glyphs. Language stacks therefore need the bare web-font family, so the script font sits before the fallback.
const bare = (f: { style: { fontFamily: string } }) => f.style.fontFamily.split(',')[0].trim();
const fontVars = `:root{--ff-fraunces:${bare(fraunces)};--ff-script:${bare(pinyon)}}`;

/**
 * Runs before anything else parses, so the gate is never dead. A tap on the seal (or Skip) before React hydrates
 * is remembered and replayed once the opening is ready, and the seal shows it was heard. The tap is also the audio
 * unlock: it must happen inside the gesture, so it lives here, and React calls the same __kft.unlock later.
 */
const earlyTap = `(function(){var w=window,k=w.__kft={tapped:0,skip:0,ready:0};
k.unlock=function(src){if(k.ctx||!src)return;try{var C=w.AudioContext||w.webkitAudioContext,c=new C(),a=new Audio(src),g=c.createGain();
a.loop=true;a.preload='auto';g.gain.value=0;c.createMediaElementSource(a).connect(g).connect(c.destination);c.resume();
a.play().catch(function(){});k.ctx=c;k.audio=a;k.gain=g}catch(e){}};
document.addEventListener('click',function(e){if(k.ready||!e.target.closest)return;
var s=e.target.closest('[data-gate-seal],[data-gate-skip]');if(!s)return;
var seal=document.querySelector('[data-gate-seal]');k.unlock(seal&&seal.getAttribute('data-music'));
if(s.hasAttribute('data-gate-skip'))k.skip=1;else k.tapped=1;if(seal)seal.setAttribute('data-state','queued')},true)})();`;

/**
 * Absolute base for share tags. SITE_URL wins; on Vercel the production domain is used automatically, so link
 * previews point at the deployed images rather than the placeholder domain in content/wedding.ts.
 */
const siteUrl =
  process.env.SITE_URL ??
  (process.env.VERCEL_PROJECT_PRODUCTION_URL ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}` : wedding.site.url);

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: wedding.site.title.en,
  description: wedding.site.description.en,
  robots: { index: false, follow: false }, // a private invitation, not a search result
  openGraph: {
    type: 'website',
    title: wedding.site.title.en,
    description: wedding.site.description.en,
    images: [{ url: '/og/default.jpg', width: 1200, height: 630 }],
  },
  twitter: { card: 'summary_large_image' },
};

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  viewportFit: 'cover', // lets safe-area insets reach the fixed UI
  themeColor: stops.predawn.sky[0],
};

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang={wedding.defaultLang} className={[fraunces, pinyon, deva, tamil, amiri, namesDeva, namesTamil, namesArabic].map((f) => f.variable).join(' ')}>
      <head>
        <style dangerouslySetInnerHTML={{ __html: themeCss() + fontVars + ornamentCss(listSlots()) }} />
        <script dangerouslySetInnerHTML={{ __html: earlyTap }} />
      </head>
      <body>{children}</body>
    </html>
  );
}
