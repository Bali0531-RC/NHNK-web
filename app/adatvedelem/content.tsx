"use client";

import { LegalShell } from "@/components/LegalShell";
import { useLanguage } from "@/components/LanguageProvider";
import { site } from "@/lib/site";

export default function PrivacyPage() {
  const { lang } = useLanguage();
  const hu = lang === "hu";

  return (
    <LegalShell
      title={hu ? "Adatvédelmi tájékoztató" : "Privacy Policy"}
      intro={
        hu
          ? "Röviden: az NHNK nem gyűjt rólad adatot. Nincs saját szerverünk, nincs analitika, nincs hirdetés. Az alábbiakban részletesen is leírjuk, mi történik az adataiddal."
          : "In short: NHNK collects no data about you. We run no server of our own, there is no analytics and no advertising. The details are set out below."
      }
    >
      {hu ? (
        <>
          <h2>1. A fejlesztők és az adatkezelési szerepek</h2>
          <p>
            Az NHNK Androidos és webes változatát <strong>{site.author} ({site.authorHandle})</strong>,
            az iOS (Apple App Store) változatot pedig <strong>{site.iosAuthor} ({site.iosAuthorHandle})</strong>{" "}
            magánszemélyként fejleszti és adja ki. Adatvédelmi és jogi kapcsolat:{" "}
            <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a> (általános megkeresés:{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>).
          </p>
          <p>
            A kliensalkalmazásokban kezelt Neptun-adatok és hitelesítési adatok kizárólag a saját
            készülékeden maradnak, azokat nem gyűjtjük és nem férünk hozzájuk, így e helyi
            alkalmazásadatok tekintetében nem minősülünk GDPR szerinti adatkezelőnek. Közvetlen
            e-mailes megkeresés vagy a weboldal kiszolgálása során átmenetileg kezelt technikai
            adatok (például IP-cím a weboldal infrastruktúrájában) kapcsán járunk el érintettként /
            adatkezelőként.
          </p>
          <p>
            Az NHNK <strong>független, nem hivatalos</strong> alkalmazás. Nem áll kapcsolatban a
            Campus Codeworks Zrt.-vel (korábban SDA Informatika Zrt.), a Neptun rendszer
            fejlesztőjével, sem bármely felsőoktatási intézménnyel.
          </p>
          <p>
            Az alkalmazás nyílt forráskódú (MIT licenc alatt), teljes forráskódja nyilvánosan
            elérhető és auditálható a{" "}
            <a href={site.repo} target="_blank" rel="noopener noreferrer">
              GitHubon
            </a>
            , így bárki ellenőrizheti, hogy az alkalmazás valóban nem gyűjt vagy továbbít adatokat.
          </p>

          <h2>2. Milyen adatokat kezel az alkalmazás?</h2>
          <p>
            Az alkalmazás működéséhez a következő adatok kerülnek a készülékedre, kizárólag helyben
            tárolva:
          </p>
          <ul>
            <li>Neptun felhasználónév, jelszó és az intézményed kiszolgálójának címe</li>
            <li>Opcionálisan a kétlépcsős azonosítás titkos kulcsa, ha az automatikus újrabejelentkezést kéred</li>
            <li>A Neptunból lekért adatok: órarend, jegyek, üzenetek, befizetések, időszakok, tárgyak</li>
            <li>Alkalmazásbeállítások: nyelv, téma, betűméret, értesítési beállítások</li>
          </ul>
          <p>
            <strong>Helyi adatbiztonság:</strong> A jelszavadat, a munkamenet-tokeneket és az
            opcionális kétlépcsős azonosítási (2FA) titkos kulcsot az alkalmazás titkosítva, a
            készülék operációs rendszerének natív biztonságos tárolójában (Androidon az Android
            Keystore, iOS-en a Keychain által védett tárolóban) őrzi. A kevésbé érzékeny,
            gyorsítótárazott tanulmányi adatok és beállítások az alkalmazás elszigetelt (sandboxolt)
            helyi tárhelyén maradnak, és az alkalmazás indítása opcionálisan biometrikus vagy
            PIN-kódos védelemmel is lezárható.
          </p>

          <h2>3. Hová kerülnek ezek az adatok?</h2>
          <p>
            <strong>Sehová, ami hozzánk tartozna.</strong> A belépési adataid közvetlenül az általad
            kiválasztott intézmény Neptun-kiszolgálójára mennek, titkosított (HTTPS) kapcsolaton. Az
            NHNK nem üzemeltet köztes szervert, és nem továbbítja az adataidat harmadik félnek.
          </p>
          <p>
            Minden lekért adat a készüléked helyi tárolójában marad. Ha kijelentkezel vagy törlöd az
            alkalmazást, ezek az adatok is törlődnek.
          </p>

          <h2>4. Amit nem csinálunk</h2>
          <ul>
            <li>Nincs analitika, telemetria vagy használatkövetés</li>
            <li>Nincs hirdetés és nincs hirdetési azonosító</li>
            <li>Nincs automatikus hibajelentés-küldés</li>
            <li>Nincs felhasználói fiók az NHNK oldalán</li>
            <li>Nem adunk el és nem osztunk meg semmilyen adatot</li>
          </ul>
          <p>
            <strong>Manuális diagnosztikai export:</strong> Az alkalmazás opcionális fejlesztői
            nézete lehetővé teszi egy helyi diagnosztikai jelentés mentését vagy vágólapra
            másolását hibakeresés céljából. Ez a jelentés kizárólag technikai adatokat (indítási és
            hálózati válaszidőket, memóriahasználatot, valamint szűrt végpontútvonalakat és
            hibajelzéseket) tartalmaz — belépési adatokat, kérés-törzseket, lekérdezési
            paramétereket vagy személyes tanulmányi adatokat nem. A jelentés soha nem kerül
            automatikusan továbbításra; csak akkor hagyja el a készülékedet, ha te magad
            manuálisan elküldöd vagy megosztod.
          </p>

          <h2>5. Külső szolgáltatások</h2>
          <h3>5.1 Az intézményed Neptun-kiszolgálója</h3>
          <p>
            Az alkalmazás minden tanulmányi adatot innen kér le. Ezen adatok kezelésére az
            intézményed, illetve a Neptun üzemeltetőjének saját adatvédelmi tájékoztatója vonatkozik.
          </p>
          <h3>5.2 GitHub</h3>
          <p>
            Az alkalmazás a GitHubról tölti le a támogatott intézmények listáját, a letölthető nyelvi
            csomagokat és témákat, valamint innen ellenőrzi, hogy van-e újabb kiadás. Ezek a kérések
            nem tartalmaznak azonosításra alkalmas adatot, de a GitHub (mint minden webkiszolgáló)
            láthatja a kérés IP-címét. Erre a GitHub adatvédelmi tájékoztatója vonatkozik.
          </p>
          <h3>5.3 Google Play és Apple App Store</h3>
          <p>
            Ha az alkalmazást a Google Play áruházból vagy az Apple App Store-ból telepítetted, a
            telepítésre és a frissítésekre a Google, illetve az Apple saját adatkezelése vonatkozik.
            Erre nincs ráhatásunk, és személyes szinten nem kapunk hozzáférést az áruházak által
            gyűjtött egyéni adatokhoz.
          </p>
          <h3>5.4 A weboldalon futó demó</h3>
          <p>
            A kezdőlapon lévő demó a valódi alkalmazás böngészőben futó változata, kitalált
            mintaadatokkal. Egyetlen Neptun-kiszolgálóhoz sem kapcsolódik, és amit a demóba beírsz,
            az nem hagyja el a böngésződet.
          </p>
          <p>
            A demó csak akkor indul el, ha rákattintasz. Az oldal megnyitása önmagában semmit nem
            tölt le. Indításkor a Flutter grafikus motorját a Google www.gstatic.com címéről, egy
            betűtípust a fonts.gstatic.com címről, a nyelvek és témák listáját pedig a GitHubról
            tölti be. Ezek a kiszolgálók (mint minden webkiszolgáló) láthatják a kérés IP-címét,
            amire a Google, illetve a GitHub saját adatvédelmi tájékoztatója vonatkozik.
          </p>
          <h3>5.5 Cloudflare (weboldal CDN és védelem)</h3>
          <p>
            Az nhnk.hu weboldal forgalma a Cloudflare, Inc. tartalomszolgáltató és biztonsági
            hálózatán (fordított proxy, TLS, DDoS-védelem, gyorsítótárazás) keresztül halad át. Ennek
            részeként a Cloudflare láthatja a weboldal látogatóinak IP-címét és a szokásos
            HTTP-fejléceket; erre a Cloudflare saját adatvédelmi tájékoztatója irányadó.
          </p>
          <h3>5.6 Expo Updates (kizárólag az iOS alkalmazásban)</h3>
          <p>
            Az iOS alkalmazás az Expo frissítési szolgáltatásán (<code>u.expo.dev</code>, 650
            Industries, Inc. / Expo) keresztül ellenőrizheti az alkalmazásfrissítéseket. E kérések
            során az Expo szervere láthatja a készülék IP-címét, valamint az alapvető futtatókörnyezeti
            és verzióinformációkat az Expo saját adatvédelmi tájékoztatója szerint. Az Android
            alkalmazás nem használ Expót.
          </p>

          <h2>6. Jelentkezés a zárt tesztre</h2>
          <p>
            Ez a pont <strong>kizárólag a weboldalra</strong> vonatkozik, az alkalmazásra nem. A
            Google Play zárt tesztidőszaka lezárult, az alkalmazás nyilvánosan elérhető az
            áruházban, így a jelentkezési űrlap már nem fogad és nem tárol új e-mail-címeket.
          </p>
          <p>
            A zárt teszt ideje alatt megadott e-mail-címeket kizárólag a Google Play tesztelői
            meghívó kiküldéséhez használtuk (IP-cím és hírlevél nélkül), és a teszt lezárultával
            törlésre kerültek. További kérdés esetén a lenti kapcsolati e-mail-címen írhatsz.
          </p>

          <h2>7. Jogosultságok és céljuk</h2>
          <ul>
            <li><strong>Internet</strong>: a Neptun-kiszolgáló elérése</li>
            <li><strong>Értesítések</strong>: órákra, vizsgákra, befizetési határidőkre figyelmeztetés</li>
            <li><strong>Pontos ébresztők</strong>: az értesítések időzítése a megfelelő időpontra</li>
            <li><strong>Rezgés</strong>: visszajelzés a felületen</li>
            <li><strong>Tárhely</strong>: naptár- és adatexport mentése, ha te kéred</li>
            <li>
              <strong>Csomagok telepítése</strong>: kizárólag a GitHubról letöltött változatban, a
              beépített frissítő működéséhez. A Google Play áruházból telepített változat ezt a
              jogosultságot nem tartalmazza.
            </li>
          </ul>

          <h2>8. Adatmegőrzés és adattörlés</h2>
          <p>
            Mivel semmit nem tárolunk a saját oldalunkon, központi adatmegőrzési idő sincs. A
            készüléken tárolt minden adat (beleértve a biztonságos tárolóban lévő belépési
            adatokat és a gyorsítótárat is) addig marad meg, amíg ki nem jelentkezel az
            alkalmazásból, vagy el nem távolítod azt a készülékedről.
          </p>
          <p>
            Ha hibabejelentés vagy kérdés miatt e-mailt írsz a{" "}
            <a href={`mailto:${site.helpEmail}`}>{site.helpEmail}</a> vagy{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> címre, az
            e-mail-címedet és az üzenet tartalmát kizárólag a válaszadáshoz és a probléma
            megoldásához használjuk fel, harmadik félnek nem adjuk át, és a megkeresés lezárása
            után (vagy kérésedre bármikor azonnal) töröljük.
          </p>

          <h2>9. Gyermekek</h2>
          <p>
            Az alkalmazás felsőoktatásban tanulóknak készült, és nem 16 év alatti gyermekeknek szól.
            Tudatosan nem gyűjtünk adatot gyermekektől, ahogy senki mástól sem.
          </p>

          <h2>10. A te jogaid és az adatok törlése (GDPR)</h2>
          <p>
            Mivel az NHNK nem tárol személyes adatot szervereken, a hozzáférési, helyesbítési és
            törlési jogod gyakorlatilag a saját készülékeden érvényesül: az adatok teljes
            törléséhez elég kijelentkezned vagy eltávolítanod az alkalmazást. A Neptunban tárolt
            adataiddal kapcsolatos jogaidat az intézményednél tudod érvényesíteni.
          </p>

          <h2>11. A tájékoztató módosítása</h2>
          <p>
            Ha a tájékoztató változik, a módosított változat ezen az oldalon jelenik meg, frissített
            dátummal. Lényeges változás esetén a kiadási jegyzetekben is jelezzük.
          </p>

          <h2>12. Kapcsolat és impresszum</h2>
          <ul>
            <li>
              <strong>Android &amp; Web fejlesztő és üzemeltető:</strong> {site.author} ({site.authorHandle},
              magánszemély)
            </li>
            <li>
              <strong>iOS fejlesztő és Apple App Store kiadó:</strong> {site.iosAuthor} ({site.iosAuthorHandle},
              magánszemély)
            </li>
            <li>
              <strong>E-mail (adatvédelmi és jogi ügyek):</strong>{" "}
              <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a>
            </li>
            <li>
              <strong>E-mail (általános kapcsolat és segítség):</strong>{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>,{" "}
              <a href={`mailto:${site.helpEmail}`}>{site.helpEmail}</a>
            </li>
            <li>
              <strong>Tárhelyszolgáltató neve:</strong> ByteFly Kft. (Vipy Dedicated Server)
            </li>
            <li>
              <strong>Tárhelyszolgáltató székhelye:</strong> 9022 Győr, Batthyány tér 6. 1. em. 6.
              ajtó
            </li>
            <li>
              <strong>Tárhelyszolgáltató elérhetősége:</strong>{" "}
              <a href="mailto:info@vipy.hu">info@vipy.hu</a>,{" "}
              <a href="https://vipy.hu" target="_blank" rel="noopener noreferrer">
                https://vipy.hu
              </a>
            </li>
            <li>
              <strong>CDN / fordított proxy (weboldal):</strong> Cloudflare, Inc. (
              <a href="https://www.cloudflare.com" target="_blank" rel="noopener noreferrer">
                https://www.cloudflare.com
              </a>
              )
            </li>
          </ul>
        </>
      ) : (
        <>
          <h2>1. Who is responsible</h2>
          <p>
            The Android and web versions of NHNK are developed and published by{" "}
            <strong>{site.author} ({site.authorHandle})</strong>, and the iOS (Apple App Store)
            version is developed and published by{" "}
            <strong>{site.iosAuthor} ({site.iosAuthorHandle})</strong>, each acting as a private
            individual. Privacy and legal contact:{" "}
            <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a> (general contact:{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>).
          </p>
          <p>
            Academic and authentication data handled inside the client applications stays strictly
            on your own device; we do not collect or access it, and therefore do not act as a GDPR
            data controller for local client-side Neptun data. We act as data controller only for
            direct support/legal emails you choose to send us and transiently for website
            infrastructure requests.
          </p>
          <p>
            NHNK is an <strong>independent, unofficial</strong> application. It is not affiliated
            with Campus Codeworks Zrt. (formerly SDA Informatika Zrt.), the developer of the Neptun
            system, or with any higher education institution.
          </p>
          <p>
            The application is open source (released under the MIT licence), and its complete
            source code is publicly available for auditing on{" "}
            <a href={site.repo} target="_blank" rel="noopener noreferrer">
              GitHub
            </a>
            , allowing anyone to verify that no data is collected or transmitted to us.
          </p>

          <h2>2. What data the app handles</h2>
          <p>The following is stored on your device, and only there:</p>
          <ul>
            <li>Your Neptun username, password and your institution&rsquo;s server address</li>
            <li>Optionally your two-factor secret, if you ask for automatic re-authentication</li>
            <li>Data fetched from Neptun: timetable, grades, messages, payments, periods, subjects</li>
            <li>App settings: language, theme, font size, notification preferences</li>
          </ul>
          <p>
            <strong>Local data security:</strong> Your password, session tokens and optional
            two-factor authentication (2FA) secret are encrypted at rest using your device&rsquo;s
            native secure storage (backed by the Android Keystore on Android and the Keychain on
            iOS). Cached academic data and preferences are kept inside the application&rsquo;s
            sandboxed local storage, and app launch can optionally be protected with biometric or
            device PIN authentication.
          </p>

          <h2>3. Where that data goes</h2>
          <p>
            <strong>Nowhere that belongs to us.</strong> Your login details are sent directly to the
            Neptun server of the institution you select, over an encrypted (HTTPS) connection. NHNK
            operates no intermediary server and passes your data to no third party.
          </p>
          <p>
            Everything fetched stays in your device&rsquo;s local storage. Logging out or uninstalling
            the app removes it.
          </p>

          <h2>4. What we do not do</h2>
          <ul>
            <li>No analytics, telemetry or usage tracking</li>
            <li>No advertising and no advertising identifier</li>
            <li>No automatic crash reporting</li>
            <li>No user accounts on the NHNK side</li>
            <li>We neither sell nor share any data</li>
          </ul>
          <p>
            <strong>Manual diagnostic exports:</strong> An optional developer diagnostics screen
            lets you save or copy a local diagnostic report for troubleshooting. That report
            contains technical timings, memory usage, redacted request paths and error traces only
            — never passwords, tokens, request bodies, query strings or personal academic data. It
            is never transmitted automatically and only leaves your device if you manually share or
            send it yourself.
          </p>

          <h2>5. Third-party services</h2>
          <h3>5.1 Your institution&rsquo;s Neptun server</h3>
          <p>
            All academic data is fetched from there. Its handling is governed by the privacy policy
            of your institution and of the Neptun operator.
          </p>
          <h3>5.2 GitHub</h3>
          <p>
            The app downloads the list of supported institutions, the optional language packs and
            themes, and the update check from GitHub. These requests carry no identifying
            information, but GitHub, like any web server, can see the requesting IP address. That
            is covered by GitHub&rsquo;s own privacy policy.
          </p>
          <h3>5.3 Google Play and Apple App Store</h3>
          <p>
            If you installed the app from Google Play or the Apple App Store, installation and
            updates are subject to Google&rsquo;s or Apple&rsquo;s own data handling. We have no
            control over that and receive no personal-level access to store telemetry.
          </p>
          <h3>5.4 The demo on this website</h3>
          <p>
            The demo on the home page is the real app running inside your browser against fictional
            sample data. It never connects to a Neptun server, and nothing you type into it leaves
            your browser.
          </p>
          <p>
            It only starts once you click it. Merely opening the page downloads nothing. On start it
            loads the Flutter graphics engine from Google&rsquo;s www.gstatic.com, a font from
            fonts.gstatic.com, and the language and theme lists from GitHub. Those servers, like any
            web server, can see the requesting IP address, which is covered by Google&rsquo;s and
            GitHub&rsquo;s own privacy policies.
          </p>
          <h3>5.5 Cloudflare (website CDN and security)</h3>
          <p>
            Traffic to nhnk.hu is routed through Cloudflare, Inc.&rsquo;s content delivery and
            security network (reverse proxy, TLS, DDoS protection, caching). As part of delivering
            the site, Cloudflare sees visitor IP addresses and standard HTTP headers under
            Cloudflare&rsquo;s own privacy policy.
          </p>
          <h3>5.6 Expo Updates (iOS app only)</h3>
          <p>
            The iOS application may contact Expo&rsquo;s update service (<code>u.expo.dev</code>,
            650 Industries, Inc. / Expo) to check for application updates. During those checks, Expo
            receives the device IP address and basic runtime/app-version metadata under Expo&rsquo;s
            own privacy policy. The Android application does not use Expo.
          </p>

          <h2>6. Signing up for the closed test</h2>
          <p>
            This section concerns <strong>the website only</strong>, not the app. The Google Play
            closed testing phase has ended and the app is publicly available on the store, so the
            sign-up form no longer accepts or stores email addresses.
          </p>
          <p>
            Email addresses submitted during the closed test were used solely to send Google Play
            tester invitations (with no IP logging and no newsletter) and were removed upon
            completion of the test. Write to the contact address below if you have any questions.
          </p>

          <h2>7. Permissions and why they exist</h2>
          <ul>
            <li><strong>Internet</strong>: to reach the Neptun server</li>
            <li><strong>Notifications</strong>: reminders for classes, exams and payment deadlines</li>
            <li><strong>Exact alarms</strong>: to fire those reminders at the right moment</li>
            <li><strong>Vibration</strong>: interface feedback</li>
            <li><strong>Storage</strong>: saving a calendar or data export, when you ask for one</li>
            <li>
              <strong>Install packages</strong>: only in the build distributed via GitHub, for the
              in-app updater. The Google Play build does not request this permission.
            </li>
          </ul>

          <h2>8. Data retention and data deletion</h2>
          <p>
            Since we store nothing on our side, there is no server-side retention period. All data
            stored on your device (including encrypted credentials and cached data) remains only
            until you log out or uninstall the app, either of which permanently deletes it from the
            device.
          </p>
          <p>
            If you email <a href={`mailto:${site.helpEmail}`}>{site.helpEmail}</a> or{" "}
            <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a> for
            support, your email address and message content are used strictly to troubleshoot and
            reply to your inquiry, are never shared with third parties, and are deleted once the
            issue is resolved (or immediately upon your request).
          </p>

          <h2>9. Children</h2>
          <p>
            The app is intended for students in higher education and is not directed at children
            under 16. We knowingly collect no data from children, nor from anyone else.
          </p>

          <h2>10. Your rights and data deletion (GDPR)</h2>
          <p>
            Because NHNK holds no personal data on any server, your rights of access, rectification
            and erasure (data deletion) are exercised directly on your own device: logging out or
            uninstalling the app immediately deletes all locally stored data. Rights concerning the
            data held inside Neptun itself must be exercised with your institution.
          </p>

          <h2>11. Changes to this policy</h2>
          <p>
            If this policy changes, the updated version appears on this page with a new date.
            Significant changes will also be noted in the release notes.
          </p>

          <h2>12. Contact and Impressum</h2>
          <ul>
            <li>
              <strong>Android &amp; Web developer and operator:</strong> {site.author} ({site.authorHandle}, private
              individual)
            </li>
            <li>
              <strong>iOS developer and Apple App Store publisher:</strong> {site.iosAuthor} ({site.iosAuthorHandle},
              private individual)
            </li>
            <li>
              <strong>Email (privacy and legal):</strong>{" "}
              <a href={`mailto:${site.legalEmail}`}>{site.legalEmail}</a>
            </li>
            <li>
              <strong>Email (general contact and support):</strong>{" "}
              <a href={`mailto:${site.contactEmail}`}>{site.contactEmail}</a>,{" "}
              <a href={`mailto:${site.helpEmail}`}>{site.helpEmail}</a>
            </li>
            <li>
              <strong>Hosting provider name:</strong> ByteFly Kft. (Vipy Dedicated Server)
            </li>
            <li>
              <strong>Hosting provider registered seat:</strong> 9022 Győr, Batthyány tér 6. 1. em.
              6. ajtó, Hungary
            </li>
            <li>
              <strong>Hosting provider contact:</strong>{" "}
              <a href="mailto:info@vipy.hu">info@vipy.hu</a>,{" "}
              <a href="https://vipy.hu" target="_blank" rel="noopener noreferrer">
                https://vipy.hu
              </a>
            </li>
            <li>
              <strong>CDN / reverse proxy (website):</strong> Cloudflare, Inc. (
              <a href="https://www.cloudflare.com" target="_blank" rel="noopener noreferrer">
                https://www.cloudflare.com
              </a>
              )
            </li>
          </ul>
        </>
      )}
    </LegalShell>
  );
}
