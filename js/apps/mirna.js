// Mirna: meeting notes, now at mirnaapp.com.
// Brand: Serra #2E4A3B, Sage #A9B8A3, Terra #B4532F, Ipê #E3B23C, Mist #F5F3EC,
// Paper #FBFAF6, Moss #DCE3D6, Soapstone #2F3431. Fraunces headings, Figtree text.
// Rule: the forest app icon and the wordmark never appear together. This page uses the wordmark only.
//
// For now this page is a single link to Mirna's own site. The full page it used to
// show (features, video, screenshots, downloads) is archived in ./mirna-full.js.

const wordmark = `<span aria-hidden="true">m<span class="idot">ı<span></span></span>rna</span><span class="visually-hidden">Mirna</span>`;

const scene = `
<svg class="scene-fill" viewBox="0 0 1280 860" preserveAspectRatio="xMidYMax slice">
  <defs>
    <filter id="mist-mirna" x="-20%" y="-300%" width="140%" height="700%"><feGaussianBlur stdDeviation="14"/></filter>
  </defs>
  <g class="sunbob">
    <circle class="halo" cx="1110" cy="112" r="70" fill="none" stroke="#E3B23C" stroke-width="3"/>
    <circle cx="1110" cy="112" r="62" fill="#E3B23C"/>
  </g>
  <g class="pan" style="animation-duration: 150s">
    <path d="M0 630 C 127 630, 253 560, 380 560 C 507 560, 633 615, 760 615 C 857 615, 953 575, 1050 575 C 1127 575, 1203 630, 1280 630 C 1407 630, 1533 560, 1660 560 C 1787 560, 1913 615, 2040 615 C 2137 615, 2233 575, 2330 575 C 2407 575, 2483 630, 2560 630 L 2560 860 L 0 860 Z" fill="#DCE3D6"/>
  </g>
  <g filter="url(#mist-mirna)" opacity="0.85"><ellipse class="mistband" cx="640" cy="652" rx="560" ry="26" fill="#FFFFFF"/></g>
  <g class="pan" style="animation-duration: 95s">
    <path d="M0 700 C 100 700, 200 735, 300 735 C 413 735, 527 670, 640 670 C 753 670, 867 725, 980 725 C 1080 725, 1180 700, 1280 700 C 1380 700, 1480 735, 1580 735 C 1693 735, 1807 670, 1920 670 C 2033 670, 2147 725, 2260 725 C 2360 725, 2460 700, 2560 700 L 2560 860 L 0 860 Z" fill="#A9B8A3"/>
    <path d="M640 672 V 650 M1920 672 V 650 M220 728 V 712 M1500 728 V 712" stroke="#6B4A2E" stroke-width="3"/>
    <circle cx="640" cy="640" r="15" fill="#E3B23C"/><circle cx="628" cy="647" r="10" fill="#E3B23C"/><circle cx="652" cy="647" r="10" fill="#E3B23C"/><circle cx="636" cy="635" r="6" fill="#F2CC63"/>
    <circle cx="1920" cy="640" r="15" fill="#E3B23C"/><circle cx="1908" cy="647" r="10" fill="#E3B23C"/><circle cx="1932" cy="647" r="10" fill="#E3B23C"/><circle cx="1916" cy="635" r="6" fill="#F2CC63"/>
    <circle cx="220" cy="704" r="10" fill="#E3B23C"/><circle cx="1500" cy="704" r="10" fill="#E3B23C"/>
  </g>
  <g filter="url(#mist-mirna)" opacity="0.7"><ellipse class="mistband" cx="360" cy="742" rx="420" ry="20" fill="#FFFFFF" style="animation-delay: -7s"/></g>
  <g class="pan" style="animation-duration: 62s">
    <path d="M0 790 C 120 790, 240 760, 360 760 C 480 760, 600 808, 720 808 C 820 808, 920 772, 1020 772 C 1107 772, 1193 790, 1280 790 C 1400 790, 1520 760, 1640 760 C 1760 760, 1880 808, 2000 808 C 2100 808, 2200 772, 2300 772 C 2387 772, 2473 790, 2560 790 L 2560 860 L 0 860 Z" fill="#2E4A3B"/>
    <path d="M560 860 C 600 836, 660 818, 730 808 M1840 860 C 1880 836, 1940 818, 2010 808" fill="none" stroke="#B4532F" stroke-width="4" stroke-linecap="round"/>
  </g>
  <ellipse class="petal" cx="1180" cy="40" rx="6" ry="3.5" fill="#E3B23C"/>
  <ellipse class="petal" cx="1260" cy="120" rx="5" ry="3" fill="#F2CC63" style="animation-delay: -2s"/>
  <ellipse class="petal" cx="1020" cy="10" rx="6" ry="3.5" fill="#E3B23C" style="animation-delay: -4s"/>
  <ellipse class="petal" cx="1300" cy="260" rx="5" ry="3" fill="#E3B23C" style="animation-delay: -6s"/>
  <ellipse class="petal" cx="900" cy="-20" rx="5" ry="3" fill="#F2CC63" style="animation-delay: -8s"/>
</svg>`;

const cardArt = `
<svg viewBox="0 0 142 100" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
  <rect width="142" height="100" fill="#E7E4D8"/>
  <circle cx="108" cy="30" r="13" fill="#E3B23C"/>
  <path d="M0 62 C 24 50, 48 46, 72 54 S 120 44, 142 50 L142 100 L0 100 Z" fill="#DCE3D6"/>
  <path d="M0 76 C 28 66, 56 64, 84 72 S 128 64, 142 68 L142 100 L0 100 Z" fill="#A9B8A3"/>
  <path d="M0 90 C 34 82, 66 80, 98 88 S 132 84, 142 86 L142 100 L0 100 Z" fill="#2E4A3B"/>
</svg>`;

export default {
  id: 'mirna',
  number: '01',
  name: 'Mirna',
  line: 'Meeting notes',
  theme: { bg: '#F5F3EC', ink: '#2E4A3B', header: 'rgba(245, 243, 236, 0.9)' },
  nameFont: 'var(--font-serif)',
  url: 'https://mirnaapp.com',
  scene,
  cardArt,

  hero: ({ icons }) => `
    <div class="hero-copy mirna-copy mirna-link-copy">
      <span class="eyebrow s s1">No. 01 · Meeting notes</span>
      <h1 class="mirna-wordmark s s2">${wordmark}</h1>
      <div class="mistline s s2" aria-hidden="true"><span></span><span></span><span></span></div>
      <p class="mirna-tagline s s3">Every conversation, remembered.</p>
      <a class="mirna-site s s4" href="https://mirnaapp.com" data-track="mirnaapp/hero">
        <span class="mirna-site-text">
          <span class="mirna-site-label">Mirna has its own home now</span>
          <span class="mirna-site-host">mirnaapp.com</span>
        </span>
        <span class="mirna-site-arrow">${icons.arrowRight}</span>
      </a>
    </div>`,

  // No details below the fold for now, so there's no Know more.
  details: null,
};
