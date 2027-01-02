// The address may be shared with other sites of the same owner, so only caches with this
// prefix are ever touched.
const PREFIX = 'channel-scripts-';
const CACHE = PREFIX + 'ee167b18d919';
const FILES = ["./","./assets/1-BCewqoSr.webp","./assets/10a-DXd0STys.webp","./assets/11a-BAKCTEhx.webp","./assets/12a-vlWaMs7l.webp","./assets/13-B8inyeEr.webp","./assets/14-CGiqU-Eu.webp","./assets/15-lJzeNl7G.webp","./assets/16-DNfMDxTk.webp","./assets/2-DPfjIZX6.webp","./assets/3-Ch1kmPq-.webp","./assets/4-B2srzyzr.webp","./assets/5-Bww-YR77.webp","./assets/6-DJFng2ex.webp","./assets/7-sxfem5GN.webp","./assets/8a-DFo4ifvB.webp","./assets/9a-Dk4Cip-X.webp","./assets/abouzaid-BDqzkhax.webp","./assets/alexandria-arabic-wght-normal-Cm_icS1p.woff2","./assets/alexandria-latin-wght-normal-D4KEPg2G.woff2","./assets/angle-closeup-Fe-u2Z2r.webp","./assets/angle-dutch-BIx_KbYf.webp","./assets/angle-framed-cAXUOAS_.webp","./assets/angle-ground-DZ8UBPle.webp","./assets/angle-high-E4aH_MSW.webp","./assets/angle-inside-DhZ5a-n0.webp","./assets/angle-low-DXqr4w4-.webp","./assets/angle-profile-5eNaxfzj.webp","./assets/angle-shoulder-CbNGKmUD.webp","./assets/angle-topdown-BJWPdsOO.webp","./assets/angle-wide-D0N8mOkt.webp","./assets/aqliya-9Nv67wYO.webp","./assets/bedri-B3kHdsm8.webp","./assets/bidaya-B6TKQNmJ.webp","./assets/bokra-Csyd_Kbx.webp","./assets/broll-BesTtRL3.webp","./assets/cover-apathy-CuyMIxFk.webp","./assets/cover-calculus-CLCokkgp.webp","./assets/cover-crypto-C0RClztw.webp","./assets/cover-idea-DS6l5wna.webp","./assets/cover-imaginary-BAyu-2wJ.webp","./assets/cover-limits-BaXqYpTT.webp","./assets/cover-logs-_3UArIER.webp","./assets/cover-password-cAWC4-cu.webp","./assets/cover-phreaks-tWO6DAkm.webp","./assets/cover-virus-BBL0wCQF.webp","./assets/cover-vpn-Bk5Xnq9a.webp","./assets/cover-zero-D0PKKBWg.webp","./assets/cover-zeroclick-NdtS8CU6.webp","./assets/cut-apathy-ukPziIaD.webp","./assets/cut-calculus-mifbNGLo.webp","./assets/cut-crypto-Ba4SWNyX.webp","./assets/cut-imaginary-Bj1XNoGU.webp","./assets/cut-limits-ChoQqQj7.webp","./assets/cut-logs-BE8WayGj.webp","./assets/cut-password-DNzVe_MI.webp","./assets/cut-phreaks-DW0QKLsT.webp","./assets/cut-virus-DGR7mrx7.webp","./assets/cut-vpn-BcBKpS8e.webp","./assets/cut-zero-CAA0QUt3.webp","./assets/cut-zeroclick-DAOjnhCZ.webp","./assets/dahiya-B_slipSX.webp","./assets/doaa-DogfzwQt.webp","./assets/erga-CucZqoMR.webp","./assets/gald-Be6KtlHv.webp","./assets/haseb-CvMGAmWs.webp","./assets/index-2hgSbzhk.js","./assets/index-uJSpgn8y.css","./assets/leh-ByG4Kvef.webp","./assets/maak-Dn0e694T.webp","./assets/mamdouh-DgZggSzN.webp","./assets/moakhar-DVWrhDZ5.webp","./assets/mohajer-JgTunqSm.webp","./assets/moshkla-l00ahJ6M.webp","./assets/nas-Bq9dOLD0.webp","./assets/omrak-CVbme2dd.webp","./assets/othman-CuJ4BU-Q.webp","./assets/othman-end-C6iiBNLX.webp","./assets/saay-ClC-0C2H.webp","./assets/salah-BCdh_5kP.webp","./assets/shayfak-BJH-fQWl.webp","./assets/sib-ioMQonWL.webp","./assets/stitched-packs-CCyKpBXw.js","./assets/thumb-apathy-Chk5byO0.webp","./assets/thumb-calculus-BsMkoulJ.webp","./assets/thumb-crypto-CeqaJlsW.webp","./assets/thumb-imaginary-C78o8k5g.webp","./assets/thumb-limits-64bV3pod.webp","./assets/thumb-logs-DDFiTkj1.webp","./assets/thumb-password-B6yPyJ5N.webp","./assets/thumb-phreaks-CDc0SPEM.webp","./assets/thumb-studio-DW6jcDRQ.webp","./assets/thumb-virus-DOp9bg1g.webp","./assets/thumb-vpn-DFwvNvJ9.webp","./assets/thumb-zero-Dn79ECzb.webp","./assets/thumb-zeroclick-CQtsWsjn.webp","./assets/topic-apathy-DU0dtOtV.webp","./assets/topic-calculus-Br7fX5aC.webp","./assets/topic-crypto-C6gCGMIz.webp","./assets/topic-idea-DS0qEm8p.webp","./assets/topic-imaginary-Bw9ZZ5H_.webp","./assets/topic-limits-DEpaN72y.webp","./assets/topic-logs-HpllS2wn.webp","./assets/topic-password-kCtC7hHM.webp","./assets/topic-phreaks-IPecH6A8.webp","./assets/topic-studio-CFkTF79d.webp","./assets/topic-virus-CNxt9RrT.webp","./assets/topic-vpn-CMsd4NpA.webp","./assets/topic-zero-DNLEjfZ9.webp","./assets/topic-zeroclick-npFfYAVQ.webp","./assets/vazirmatn-arabic-wght-normal-DNu_iU-z.woff2","./assets/vazirmatn-latin-wght-normal-D4RNTda3.woff2","./assets/wahda-C6-8UT8a.webp","./assets/wall-day-DK5rZ__2.webp","./assets/wall-night-C2iWeiUX.webp","./assets/yemsho-BnQaA1s0.webp","./icon-180.png","./icon-192.png","./icon-512.png","./icon.svg","./manifest.webmanifest"];

self.addEventListener('install', (event) => {
  event.waitUntil(
    caches
      .open(CACHE)
      .then((cache) => cache.addAll(FILES.map((url) => new Request(url, { cache: 'reload' }))))
      .then(() => self.skipWaiting()),
  );
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches
      .keys()
      .then((names) => names.filter((name) => name.startsWith(PREFIX) && name !== CACHE))
      .then((old) => Promise.all(old.map((name) => caches.delete(name))))
      .then(() => self.clients.claim()),
  );
});

/** The accounts' library, from the first time it is asked for. */
async function keepAccounts(url, request, fresh) {
  if (fresh.ok && url.pathname.includes('/assets/cloud-')) {
    const copy = fresh.clone();
    await caches.open(CACHE).then(
      (cache) => cache.put(request, copy),
      () => undefined,
    );
  }
  return fresh;
}

self.addEventListener('fetch', (event) => {
  const { request } = event;
  const url = new URL(request.url);
  if (request.method !== 'GET' || url.origin !== location.origin) return;
  // The studio is live, and the films' pieces weigh gigabytes; nothing of them is ever kept.
  if (/^\/(studio|packs)\//.test(url.pathname)) return;
  const wanted = request.mode === 'navigate' ? './' : request;
  event.respondWith(
    caches
      .open(CACHE)
      // A server that answers `Vary: Origin` would otherwise hide the app's own scripts from it.
      .then((cache) => cache.match(wanted, { ignoreSearch: true, ignoreVary: true }))
      .then((kept) => kept ?? fetch(request).then((fresh) => keepAccounts(url, request, fresh))),
  );
});
