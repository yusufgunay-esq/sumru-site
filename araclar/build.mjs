// Builds index.html (English) and tr/index.html (Turkish) from one template so the two languages
// cannot drift, and writes the discovery files (sitemap, llms.txt, robots, IndexNow key).
//
//   node araclar/build.mjs
//
// Everything visible is static HTML: no framework, no build-time JSX, no third party request.
// Screenshots are captured from the app itself (see README, "Screenshots").
import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const kok = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const KOK_URL = 'https://yusufgunay-esq.github.io/sumru-site/';
const INDIRME = 'https://github.com/yusufgunay-esq/sumru-site/releases/latest';
const DEPO = 'https://github.com/yusufgunay-esq/sumru-site';
const STUDIO = 'https://yusufgunay-esq.github.io/';
const FIYAT_SAYFA = STUDIO + 'pricing/';
const KOSULLAR = STUDIO + 'terms/';
const GIZLILIK = STUDIO + 'privacy/';
const IADE = STUDIO + 'refunds/';
const SURUM = '0.1.0';
const OLCUM_TARIHI = '22 November 2026';
const BUGUN = new Date().toISOString().slice(0, 10);

// Measured on one laptop against the browser that ships with Windows 11, same engine version,
// clean profiles, median of three runs: olcum/hiz-guncel.json in the source repository.
const OLCUM = {
  makas: [
    {
      baslik: { en: 'Ten tabs, restored and left idle', tr: 'On sekme, geri yüklenmiş, boşta' },
      etiket: { en: 'private bytes · processes', tr: 'özel bellek · süreç' },
      bizim: { en: '317 MB · 7 processes', tr: '317 MB · 7 süreç' },
      onlar: { en: '599 MB · 21 processes', tr: '599 MB · 21 süreç' },
      oran: 0.53,
    },
    {
      baslik: { en: 'A Turkish news front page, first 15 seconds', tr: 'Bir Türk haber sitesinin ana sayfası, ilk 15 saniye' },
      etiket: { en: 'bytes read · requests', tr: 'okunan bayt · istek' },
      bizim: { en: '3.3 MB · 112 requests', tr: '3,3 MB · 112 istek' },
      onlar: { en: '47.5 MB · 560 requests', tr: '47,5 MB · 560 istek' },
      oran: 0.07,
    },
    {
      baslik: { en: 'The same front page, ready to read', tr: 'Aynı ana sayfa, okumaya hazır' },
      etiket: { en: 'from the first click', tr: 'ilk tıklamadan itibaren' },
      bizim: { en: '4.7 s', tr: '4,7 sn' },
      onlar: { en: '11.9 s', tr: '11,9 sn' },
      oran: 0.4,
    },
  ],
};

const L = {
  en: {
    lang: 'en', yol: '', kanon: KOK_URL, diger: 'tr', digerAd: 'TR', digerEtiket: 'Türkçe', digerYol: 'tr/',
    marka: 'Tern', markaDiger: 'Sumru',
    title: 'Tern: the light browser for Windows 11',
    desc: 'Tern is a free, light browser for Windows 11 x64: half the memory with ten tabs, a tenth of the data on a news page, no account and no telemetry.',
    ogAlt: 'Tern open on its new tab at night: a sailboat on dark water under a low moon.',
    nav: { sayilar: 'Numbers', neden: 'Why Tern', gizlilik: 'Privacy', fiyat: 'Price', sss: 'FAQ' },
    menu: 'Main menu', atla: 'Skip to content', indirKisa: 'Download',

    heroUst: 'Windows 11 · x64 · free for personal use',
    h1a: 'The light browser', h1b: 'for Windows 11.',
    alt: 'Tern runs on the engine Windows 11 already ships and drops everything that is not the page you asked for. What is left is measured, not promised.',
    d1: 'Download for Windows 11', d2: 'See the numbers',
    mikro: 'Setup or portable ZIP with SHA-256 checksums. No account, no ads, nothing switched on that you did not switch on.',
    kareEtiket: 'Tern on its new tab at night. The scene is drawn for the browser; the clock is yours.',
    spec: [['cold window', '0.9 s'], ['ten tabs', '7 processes'], ['third party hosts on a news page', '4'], ['telemetry', 'none']],

    sayilarUst: 'Measured, not claimed',
    sayilarH: 'Same engine. Half the memory, a tenth of the data.',
    sayilarYanit: 'Both browsers draw pages with the same engine, so the pixels are identical. What differs is everything that gets downloaded before you see them. On one laptop, with clean profiles and a median of three runs, ten restored tabs sat idle in 317 MB on Tern and 599 MB on the browser Windows gives you.',
    biziz: 'Tern', onlar: 'Windows default',
    olcumBaslik: 'How each number was taken',
    olcumP: 'One laptop (Ryzen 7 7840HS, 32 GB), Windows 11 Home, both browsers on the same engine build 157.0.4341.60, a fresh profile for every run, median of three runs, ' + OLCUM_TARIHI + '. Cold start is process start to a ready window. Memory is private bytes of the whole process tree after twenty seconds of idle. The news row counts bytes read and requests in the first fifteen seconds after launch, with DNS over HTTPS requests excluded. Tern answers blocked requests locally, so a blocked ad never reaches the network. The measurement script and the raw JSON live in the source repository.',
    tart: 'Everything on this site, in both languages, with its fonts and its screenshots: <b>{{AGIRLIK}}</b>. One news front page in the right hand column: <b>47.5 MB</b>.',

    nedenUst: 'What you get',
    nedenH: 'Light is not a theme. It is a list of refusals.',
    ozellikler: [
      ['It opens before you reach the mouse', 'A cold window in under a second, and the tabs you are not looking at sleep instead of eating memory.'],
      ['Blocking happens inside the engine', 'Ads and trackers are stopped before they download, so pages arrive smaller, not merely cleaner. Fewer requests means less waiting, not just less noise.'],
      ['Nothing to sign in to', 'No account, no ad network, no sponsored tiles on the new tab. Every optional service is named in Settings and stays off until you switch it on.'],
      ['A vault on your own machine', 'Passwords sealed with a key derived by Argon2id and encrypted with AES-256-GCM, filled with one click, and only on the site a record belongs to.'],
      ['Translation that stays home', 'Press translate and the page is rewritten on this computer. The language model is fetched once, when you ask for it, and its hash is checked.'],
      ['Downloads that finish', 'A dropped connection resumes instead of starting over, large files are pulled in pieces, and a video on a page can be saved.'],
    ],

    gizlilikUst: 'Privacy',
    gizlilikH: 'What leaves your computer',
    gizlilikYanit: 'Nothing, unless you ask. Tern ships no telemetry, no account and no ad network of its own. A crash writes a small note on this computer and, only if you choose, opens a prefilled issue from your own GitHub account; nothing is ever sent on its own. Every request the browser can make is named below, and each one waits in Settings until you switch it on.',
    istekler: [
      ['Block list refresh', 'once a week, can be switched off', 'A signed list of ad and tracker addresses, fetched from this project’s own repository. Nothing about you travels with the request.'],
      ['A block list you add', 'only when you press download', 'You chose the address and you pressed the button. The request carries no identity and no cookies.'],
      ['Leaked password check', 'off by default', 'The first five characters of a password’s fingerprint and nothing else: not the password, not the site, not your name. Answers come back as counts.'],
      ['Search suggestions', 'off by default', 'What you have typed so far, sent to the search engine you picked in Settings. Never inside a protected tab, never with cookies.'],
      ['Daily exchange rate', 'off by default', 'One small file a day from the Turkish central bank, so a foreign price can be shown in lira with its date. Only rate data is read.'],
      ['Update check', 'off by default', 'A public version file, weekly if you switch it on, plus one request whenever you press check for updates. No identity, no cookies.'],
      ['Translation models', 'only when you press download', 'The model for the language you asked for, verified against a published SHA-256 hash. The text of the page you translate never leaves the machine.'],
    ],
    ayarlarEtiket: 'Settings, Privacy, in English and in Turkish. Plain sentences, and every service named where it can be switched off.',
    kutuH: 'This page', kutuP: 'sets no cookies, loads no third party script, runs no analytics and serves its own fonts. GitHub, which hosts the site, keeps its own standard server logs. The browser has no analytics either: the seven requests above are the complete list, and they are the same seven in the licence text.',
    sorumluH: 'Data controller', sorumluP: 'Yusuf Günay, reachable at github.com/yusufgunay-esq. There is no user database, no mailing list and no account to delete.',

    olmazUst: 'Honest limits',
    olmazH: 'Where Tern is the wrong browser',
    olmazlar: [
      ['You are not on Windows 11.', 'x64 only, and that is not changing soon.'],
      ['You want a different rendering engine.', 'Tern drives the engine Windows 11 already installs, on purpose. A page that looks wrong here looks wrong everywhere; the weight comes from what never loads and never starts.'],
      ['You want tabs that follow you through a cloud.', 'There is no server of ours to keep them. Backup goes to a folder you pick, encrypted, and whatever carries that file cannot read it.'],
      ['You depend on one specific extension.', 'Tern installs Chromium extensions from a file and verifies the signature, but it has no store catalogue to browse. Check your extension before you switch.'],
    ],

    fiyatUst: 'What it costs',
    fiyatH: 'Free for people. Licensed for organizations.',
    fiyatYanit: 'Personal use is free: install it, keep it, no account and no nagging. An organization, meaning a company, a public office, a school, a university or an association, needs an Organization License, and can use the browser for thirty days first to see whether it fits.',
    fiyatTablo: [
      ['Personal', 'free', 'Personal, household and study use, plus solo self employed work with no employees.'],
      ['Organization', '400 TL or 12 USD per device, per year', 'VAT excluded, minimum five devices. Five hundred devices or more, or a multi year term: ask for a quote.'],
      ['Schools and non profits', 'free or reduced on request', 'Granted in writing by the author. Apply with the organization name and the device count.'],
    ],
    fiyatNot: 'The licence is a file your IT team puts in one folder, or adds from Settings. Nothing phones home and no popup interrupts anyone: the obligation is legal, not technical. Paddle sells as the merchant of record, so it takes the payment, adds the tax that applies where you live, sends the invoice and handles refunds; ask within thirty days and the refund is full. Third party components and filter lists keep their own licences.',
    fiyatCta: 'Organization licenses and terms',

    destekUst: 'Giving back',
    destekH: 'Instead of donations',
    destekP: 'Tern is free and this project does not take personal donations. If it was worth something to you, send it where it counts: humanitarian aid for civilians in Gaza and the West Bank. One organisation taking donations directly is İHH. The note lives in the README and on this page; the browser itself stays a plain tool.',

    sssUst: 'Questions',
    sssH: 'Answered plainly',
    sss: [
      ['Is Tern a new rendering engine?', 'No, and that is deliberate. Tern drives the browser engine Windows 11 already ships, so pages are laid out and painted exactly as they are in the browser that came with the system. Everything Tern is better at, memory, data, process count, startup, comes from refusing to download and refusing to start things.'],
      ['Where do my passwords live?', 'On this machine, in a vault sealed with a key derived by Argon2id and encrypted with AES-256-GCM. Autofill runs only on the exact site a record belongs to, only over HTTPS, only when every safety check passes, and it never submits a form for you.'],
      ['Can I bring my bookmarks and passwords?', 'Yes. Export bookmarks as an HTML file and passwords as a CSV from your current browser, then read them from Settings in Tern. Bookmarks are written back out in the same HTML file, so leaving later is easy too.'],
      ['Does it block every ad?', 'It stops what the lists it carries cover, inside the engine, before the request leaves: on the news front page above that was 171 third party hosts down to 4. No blocker gets everything, and sites that live on advertising will still try.'],
      ['Why is it called Tern?', 'The tern is a seabird that barely weighs a hundred grams and flies from the Arctic to the Antarctic and back every year, the longest journey on the planet. Its Turkish name is sumru, so the browser opens as Sumru on Turkish systems and as Tern on English ones.'],
      ['Is the installer signed?', 'Not yet, and that is a licence decision rather than an oversight: the free signing programme this project would qualify for is reserved for open source licences, and Tern is deliberately closed. Every release ships a setup, a portable ZIP and SHA-256 checksums, so verify the checksum the first time.'],
      ['Can I read the code?', 'The source repository is public for reading and auditing. Reading is not reuse: copying, shipping a build, making a derivative work or training a model on it all need written permission. The licence and the trademark policy are one screen each.'],
    ],

    lisansUst: 'Licences and attribution',
    lisansH: 'What Tern stands on',
    lisansYanit: 'Tern is proprietary software by Yusuf Günay: closed source, free for personal use, view only in the public repository. Third party code, models and data keep their own licences, and they are listed here rather than buried: this is a list of the work we did not do.',
    lisansKisa: [
      ['Tern itself', 'Proprietary, All Rights Reserved. Personal use free; organizations need an Organization License. The repository is public to read, not to reuse or to ship.'],
      ['This site', 'Same terms: view only. The pages, the drawings and the text are written for this project; the fonts are free under the SIL Open Font License and stay under it.'],
      ['Trademarks', 'Sumru, Tern and the logo belong to Yusuf Günay. Linking and talking about the project is welcome; naming your own build after it is not.'],
    ],
    bildirimBaslik: 'Components, models and data',
    bildirimNot: 'The full text of every licence ships next to the executable as THIRD_PARTY_NOTICES.md and opens from Settings, About. Filter lists are not embedded in the installer: they arrive from their own signed repository when you allow it, and stay under their own upstream licence.',

    son: 'A browser by',
    sonMarka: 'Tern is Sumru on Turkish systems, and one person’s work.',
    sonBasliklar: ['Get it', 'Read it', 'Terms'],
    sonLinkler: {
      indir: 'Downloads and checksums', fiyat: 'What it costs', lisans: 'Licences and notices',
      marka: 'Trademark policy', olcum: 'How this was measured', kaynak: 'Source repository (view only)',
      studio: 'Günay Studio', destek: 'Where to give instead',
      kosullar: 'Terms of service', gizlilik: 'Privacy policy', iade: 'Refund policy', kurumFiyat: 'Organization licenses',
    },
    telif: '© 2026 Yusuf Günay. All rights reserved. Sumru and Tern are trademarks of Yusuf Günay.',
    tane: 'This page sets no cookies and loads no third party script.',
  },

  tr: {
    lang: 'tr', yol: '../', kanon: KOK_URL + 'tr/', diger: 'en', digerAd: 'EN', digerEtiket: 'English', digerYol: '../',
    marka: 'Sumru', markaDiger: 'Tern',
    title: 'Sumru: Windows 11’in hafif tarayıcısı',
    desc: 'Sumru, Windows 11 x64 için ücretsiz ve hafif bir tarayıcı: on sekmede yarım bellek, haber sayfasında onda bir veri, hesap yok, telemetri yok.',
    ogAlt: 'Sumru, yeni sekmede gece sahnesiyle açık: alçak bir ayın altında koyu sularda bir yelkenli.',
    nav: { sayilar: 'Ölçümler', neden: 'Neden Sumru', gizlilik: 'Gizlilik', fiyat: 'Ücret', sss: 'Sorular' },
    menu: 'Ana menü', atla: 'İçeriğe geç', indirKisa: 'İndir',

    heroUst: 'Windows 11 · x64 · kişisel kullanıma ücretsiz',
    h1a: 'Windows 11’in', h1b: 'hafif tarayıcısı.',
    alt: 'Sumru, Windows 11’in zaten kurulu geldiği motoru çalıştırır ve istediğiniz sayfa olmayan her şeyi atar. Geriye kalan şey vaat edilmez, ölçülür.',
    d1: 'Windows 11 için indir', d2: 'Ölçümlere bak',
    mikro: 'Kurulum dosyası ya da SHA-256 toplamıyla taşınabilir ZIP. Hesap yok, reklam yok, sizin açmadığınız hiçbir şey açık değil.',
    kareEtiket: 'Yeni sekmesinde Sumru, gece. Çizim tarayıcıya ait; saat size ait.',
    spec: [['soğuk açılış', '0,9 sn'], ['on sekme', '7 süreç'], ['haber sayfasında üçüncü taraf adres', '4'], ['telemetri', 'yok']],

    sayilarUst: 'Söz değil, ölçüm',
    sayilarH: 'Aynı motor. Yarım bellek, onda bir veri.',
    sayilarYanit: 'İki tarayıcı da sayfaları aynı motorla çizdiği için pikselleri birebir aynıdır. Fark, siz onları görmeden önce indirilen her şeyde ortaya çıkar. Aynı dizüstünde, temiz profillerle ve üç koşunun ortancasıyla: geri yüklenmiş on sekme Sumru’da 317 MB boşta dururken, Windows’un hazır getirdiği tarayıcıda 599 MB durdu.',
    biziz: 'Sumru', onlar: 'Windows varsayılanı',
    olcumBaslik: 'Her sayı nasıl alındı',
    olcumP: 'Tek dizüstü (Ryzen 7 7840HS, 32 GB), Windows 11 Home, iki tarayıcı da aynı motor sürümüyle (157.0.4341.60), her koşuda temiz profil, üç koşunun ortancası, ' + OLCUM_TARIHI.replaceAll('November', 'Kasım') + '. Soğuk açılış, süreç başlangıcından pencere hazır olana kadar. Bellek, yirmi saniye boşta bekledikten sonra tüm süreç ağacının özel belleği. Haber satırı, açılıştan sonraki ilk on beş saniyede okunan baytı ve istek sayısını sayar; şifreli DNS istekleri hariç. Sumru engellediği istekleri yerelde yanıtladığı için engellenen bir reklam ağa hiç çıkmaz. Ölçüm betiği ve ham JSON kaynak deposunda durur.',
    tart: 'Bu sitedeki her şey, iki dil, fontları ve ekran görüntüleriyle: <b>{{AGIRLIK}}</b>. Sağdaki sütundaki tek bir haber ana sayfası: <b>47,5 MB</b>.',

    nedenUst: 'Ne alıyorsunuz',
    nedenH: 'Hafiflik bir tema değil, bir red listesidir.',
    ozellikler: [
      ['Fareye ulaşmadan açılır', 'Bir saniyenin altında soğuk bir pencere; bakmadığınız sekmeler bellek yemek yerine uyur.'],
      ['Engelleme motorun içinde olur', 'Reklamlar ve izleyiciler indirilmeden önce durdurulur, sayfalar sadece temiz değil, küçük gelir. Daha az istek, daha az beklemek demektir; gürültü azalmakla kalmaz.'],
      ['Girişilecek bir şey yok', 'Hesap yok, reklam ağı yok, yeni sekmede sponsorlu kutular yok. İsteğe bağlı her hizmet Ayarlar’da adıyla yazar ve siz açana kadar kapalı durur.'],
      ['Kasa kendi makinenizde', 'Argon2id ile türetilen bir anahtar ve AES-256-GCM ile kilitlenmiş parolalar; tek tıkla doldurulur ve yalnızca kaydın ait olduğu sitede.'],
      ['Çeviri evden çıkmaz', 'Çevir’e bastığınızda sayfa bu bilgisayarda yeniden yazılır. Dil modeli yalnız istediğinizde bir kez indirilir ve sağlama değeri denetlenir.'],
      ['Biten indirmeler', 'Kopan bağlantı baştan başlamak yerine kaldığı yerden sürer, büyük dosyalar parça parça çekilir, sayfadaki bir video kaydedilebilir.'],
    ],

    gizlilikUst: 'Gizlilik',
    gizlilikH: 'Bilgisayarınızdan ne çıkar',
    gizlilikYanit: 'Siz istemedikçe hiçbir şey. Sumru’da telemetri, hesap ve kendi reklam ağı yoktur. Bir çökme bu bilgisayara küçük bir not yazar ve yalnız siz seçerseniz kendi GitHub hesabınızdan önceden doldurulmuş bir konu açar; kendiliğinden hiçbir şey gönderilmez. Tarayıcının yapabileceği her istek aşağıda adıyla yazılıdır ve her biri Ayarlar’da sizin açmanızı bekler.',
    istekler: [
      ['Engel listesinin yenilenmesi', 'haftada bir, kapatılabilir', 'Reklam ve izleyici adreslerinin imzalı listesi, bu projenin kendi deposundan getirilir. İstekle birlikte sizin hakkınızda hiçbir şey gitmez.'],
      ['Sizin eklediğiniz engel listesi', 'yalnızca indirdiğe bastığınızda', 'Adresi siz seçtiniz, düğmeye siz bastınız. İstek kimlik ve çerez taşımaz.'],
      ['Sızan parola denetimi', 'varsayılan kapalı', 'Bir parolanın parmak izinin ilk beş karakteri, başka hiçbir şey: ne parola, ne site, ne adınız. Yanıtlar sayı olarak döner.'],
      ['Arama önerileri', 'varsayılan kapalı', 'Şu ana kadar yazdıklarınız, Ayarlar’da seçtiğiniz arama motoruna gider. Korunan sekmede asla, çerezle asla.'],
      ['Günlük döviz kuru', 'varsayılan kapalı', 'Yabancı bir fiyat tl ile ve tarihli gösterilebilsin diye TCMB’den günde bir küçük dosya. Yalnız kur verisi okunur.'],
      ['Sürüm denetimi', 'varsayılan kapalı', 'Açarsanız haftada bir, “Güncellemeleri denetle”ye bastığınızda bir kez, herkese açık bir sürüm dosyası sorulur. Kimlik yok, çerez yok.'],
      ['Çeviri modelleri', 'yalnızca indirdiğe bastığınızda', 'İstediğiniz dilin modeli, yayımlanmış SHA-256 değeriyle doğrulanır. Çevirdiğiniz sayfanın metni bilgisayarınızdan çıkmaz.'],
    ],
    ayarlarEtiket: 'Ayarlar, Gizlilik. sade cümleler ve kapatılabilecek her hizmet adıyla yazılı.',
    kutuH: 'Bu sayfa', kutuP: 'çerez koymaz, üçüncü taraf betik yüklemez, ölçüm yapmaz ve fontlarını kendi sunar. Siteyi barındıran GitHub kendi standart sunucu günlüklerini tutabilir. Tarayıcıda da ölçüm yoktur: yukarıdaki yedi istek listenin tamamıdır ve lisans metninde de aynı yedi yazar.',
    sorumluH: 'Veri sorumlusu', sorumluP: 'Yusuf Günay, ulaşılacak yer github.com/yusufgunay-esq. Silinecek bir kullanıcı veritabanı, posta listesi ya da hesap yoktur.',

    olmazUst: 'Dürüst sınırlar',
    olmazH: 'Sumru’nun yanlış tarayıcı olduğu yerler',
    olmazlar: [
      ['Windows 11’de değilsiniz.', 'Yalnız x64, ve bu yakında değişmeyecek.'],
      ['Başka bir çizim motoru istiyorsunuz.', 'Sumru, Windows 11’in kurulu getirdiği motoru kullanır; bu bir tercih. Burada kötü görünen bir sayfa her yerde kötü görünür; hafiflik indirilmeyen ve başlatılmayan şeylerden gelir.'],
      ['Sekmelerinizin buluttan sizi izlemesini istiyorsunuz.', 'Onları tutacak bizim bir sunucumuz yok. Yedek, sizin seçtiğiniz bir klasöre şifreli yazılır; o dosyayı taşıyan hizmet içeriğini okuyamaz.'],
      ['Tek bir eklentiye bağımlısınız.', 'Sumru Chromium eklentilerini dosyadan kurar ve imzasını doğrular, ama gezilecek bir mağaza kataloğu yoktur. Geçmeden önce eklentinizi kontrol edin.'],
    ],

    fiyatUst: 'Ne kadar',
    fiyatH: 'Kişilere ücretsiz. Kurumlara lisanslı.',
    fiyatYanit: 'Kişisel kullanım ücretsiz: kurun, kullanın, hesap yok, ısrar yok. Bir kurum, yani şirket, kamu kurumu, okul, üniversite ya da dernek, Kurum Lisansı alır; önce otuz gün deneyip uyup uymadığına bakabilir.',
    fiyatTablo: [
      ['Kişisel', 'ücretsiz', 'Kişisel, ev içi ve eğitim kullanımı, ayrıca çalışanı olmayan serbest çalışma.'],
      ['Kurum', 'cihaz başına yılda 400 TL ya da 12 USD', 'Kdv hariç, en az beş cihaz. Beş yüz cihaz ve üzeri ya da çok yıllığı: fiyat isteyin.'],
      ['Okullar ve kâr amacı gütmeyenler', 'başvuruyla ücretsiz ya da indirimli', 'Yazar tarafından yazılı olarak verilir. Kurum adı ve cihaz sayısıyla başvurun.'],
    ],
    fiyatNot: 'Lisans, BT’nizin tek bir klasöre koyduğu ya da Ayarlar’dan eklediği bir dosyadır. Eve telefon edilmez, uygulama içinden kimse rahatsız edilmez: yükümlülük teknik değil, hukuki. Satışı Paddle yürütür: ödemeyi alır, bulunduğunuz yerde geçerli vergiyi ekler, faturayı keser ve iadeleri yönetir; otuz gün içinde isterseniz iade tamdır. Üçüncü taraf bileşenler ve filtre listeleri kendi lisanslarında kalır.',
    fiyatCta: 'Kurum lisansları ve koşullar',

    destekUst: 'Karşılığında',
    destekH: 'Bağış yerine',
    destekP: 'Sumru ücretsizdir ve bu proje kişisel bağış kabul etmez. Size bir değeri olduysa, onu işe yaradığı yere gönderin: Gazze ve Batı Şeria’daki siviller için insani yardım. Doğrudan bağış alan kurumlardan biri İHH. Bu not README’de ve bu sayfada durur; tarayıcının kendisi sade bir araç olarak kalır.',

    sssUst: 'Sorular',
    sssH: 'Açık cevaplar',
    sss: [
      ['Sumru yeni bir çizim motoru mu?', 'Hayır, bilinçli olarak değil. Sumru, Windows 11’in zaten kurduğu tarayıcı motorunu sürer; sayfalar sisteminizle birlikte gelen tarayıcıda nasıl dizilip boyanıyorsa birebir öyle çizilir. Bellek, veri, süreç sayısı ve açılışta iyi olan her şey, indirilmeyen ve başlatılmayan şeylerden gelir.'],
      ['Parolalarım nerede duruyor?', 'Bu bilgisayarda, Argon2id ile türetilen bir anahtar ve AES-256-GCM ile kilitli bir kasada. Doldurma yalnız kaydın ait olduğu tam adreste, yalnız https ile, tüm güvenlik denetimleri geçerse çalışır ve asla sizin yerinize formu göndermez.'],
      ['Yer imlerimi ve parolalarımı getirebilir miyim?', 'Evet. Kullandığınız tarayıcıdan yer imlerini bir HTML dosyası, parolaları bir CSV dosyası olarak dışa aktarın; Sumru’da Ayarlar’dan içe aktarın. Yer imleri aynı HTML dosyasıyla geri çıkar, sonra ayrılmak da kolaydır.'],
      ['Her reklamı engelliyor mu?', 'Taşıdığı listelerin kapsadıklarını, istek ağa çıkmadan, motorun içinde durdurur: yukarıdaki haber ana sayfasında bu, 171 üçüncü taraf adresin 4’e inmesi demek. Hiçbir engelleyici her şeyi yakalamaz; reklama dayanan siteler yine dener.'],
      ['Adı neden Sumru?', 'Sumru, yüz gramı ancak bulan bir deniz kuşudur; her yıl Kuzey Kutbu’ndan Güney Kutbu’na ve geri uyar, gezegendeki en uzun yolculuk budur. İngilizce adı tern olduğu için tarayıcı İngilizce sistemlerde Tern, Türkçe sistemlerde Sumru olarak açılır.'],
      ['Kurulum dosyası imzalı mı?', 'Henüz değil, ve bu bir ihmal değil lisans kararı: bu projenin başvurabileceği ücretsiz imza programı yalnız açık kaynak lisanslara açık, Sumru ise bilinçli olarak kapalı. Her sürümde bir kurulum, bir taşınabilir ZIP ve SHA-256 toplamları yayımlanır; ilk çalıştırmada toplamı denetleyin.'],
      ['Kodu okuyabilir miyim?', 'Kaynak deposu okuma ve denetim için açıktır. Okumak yeniden kullanmak değildir: kopyalamak, dağıtılmak üzere derlemek, türev eser yapmak ya da bir modeli bununla eğitmek yazılı izin ister. Lisans da marka politikası da tek ekran sürer.'],
    ],

    lisansUst: 'Lisanslar ve atıf',
    lisansH: 'Sumru’nun üstünde durduğu şeyler',
    lisansYanit: 'Sumru, Yusuf Günay’ın kapalı kaynak yazılımıdır: kişisel kullanıma ücretsiz, herkese açık deposunda yalnız görüntüleme. Üçüncü taraf kod, model ve veriler kendi lisanslarında kalır ve gömülmek yerine burada listelenir: bu, bizim yapmadığımız işlerin listesi.',
    lisansKisa: [
      ['Sumru’nun kendisi', 'Kapalı kaynak, tüm hakları saklıdır. Kişisel kullanım ücretsiz; kurumlar Kurum Lisansı alır. Depo okunsun diye açıktır, yeniden kullanmak ya da dağıtmak için değil.'],
      ['Bu site', 'Aynı koşullar: yalnız görüntüleme. Sayfalar, çizimler ve metin bu proje için yazıldı; fontlar SIL Open Font License altında ve öyle kalıyor.'],
      ['Markalar', 'Sumru, Tern ve logo Yusuf Günay’a ait. Bağlantı vermek ve projeden söz etmek serbest; kendi derlemenize bu adları vermek değil.'],
    ],
    bildirimBaslik: 'Bileşenler, modeller ve veriler',
    bildirimNot: 'Her lisansın tam metni çalıştırılabilir dosyanın yanına THIRD_PARTY_NOTICES.md olarak konur ve Ayarlar, Hakkında içinden açılır. Filtre listeleri kurulum paketinin içine gömülmez: izin verdiğinizde kendi imzalı deposundan gelir ve kendi üst kaynak lisansında kalır.',

    son: 'Bir tarayıcı:',
    sonMarka: 'Sumru, İngilizce sistemlerde Tern’dir; tek bir kişinin işidir.',
    sonBasliklar: ['İndirin', 'Okuyun', 'Koşullar'],
    sonLinkler: {
      indir: 'İndirmeler ve toplamlar', fiyat: 'Ne kadar', lisans: 'Lisanslar ve bildirimler',
      marka: 'Marka politikası', olcum: 'Ölçümün yöntemi', kaynak: 'Kaynak deposu (yalnız görüntüleme)',
      studio: 'Günay Studio', destek: 'Bağış yerine nereye',
      kosullar: 'Kullanım koşulları', gizlilik: 'Gizlilik politikası', iade: 'İade politikası', kurumFiyat: 'Kurum lisansları',
    },
    telif: '© 2026 Yusuf Günay. Tüm hakları saklıdır. Sumru ve Tern, Yusuf Günay’ın markalarıdır.',
    tane: 'Bu sayfa çerez koymaz ve üçüncü taraf betik yüklemez.',
  },
};

// Component, what it does in the product, and the licence it keeps (verified against
// THIRD_PARTY_NOTICES.md in the source repository, 2026-12-11).
const BILESIMLER = [
  [{ en: 'Browser engine and runtime', tr: 'Tarayıcı motoru ve çalışma zamanı' }, [
    ['Microsoft WebView2 SDK', 'The browser engine and its .NET bridge.', 'Tarayıcı motoru ve .NET köprüsü.', 'Microsoft WebView2 SDK terms'],
    ['.NET 8 and Windows Desktop Runtime', 'Runs the application.', 'Uygulamayı çalıştırır.', 'MIT'],
  ]],
  [{ en: 'Blocking data', tr: 'Engelleme verileri' }, [
    ['EasyList, EasyPrivacy', 'Ad and tracker lists, downloaded from their own signed repository when you allow updates.', 'Reklam ve izleyici listeleri; güncellemeye izin verdiğinizde kendi imzalı depolarından indirilir.', 'GPLv3 or CC BY-SA 3.0'],
    ['EasyList Cookie', 'Compiled subset behind the automatic cookie banner refusal.', 'Çerez afişini kendiliğinden reddetmenin arkasındaki derlenmiş alt küme.', 'CC BY 3.0'],
    ['AdGuard Turkish Filter', 'Turkish ad and tracker hosts.', 'Türkçe reklam ve izleyici adresleri.', 'GPLv3'],
    ['uBlock Origin filter lists', 'Filters, quick fixes and unbreak rules.', 'Filtreler, hızlı düzeltmeler ve bozulan siteleri onaran kurallar.', 'GPLv3'],
    ['NoCoin Filter List', 'Crypto mining hosts.', 'Kripto madenciliği adresleri.', 'MIT'],
    ['Consent-O-Matic rules', 'Rules for refusing cookie banners in one click.', 'Çerez afişlerini tek tıkla reddetme kuralları.', 'MIT'],
    ['Open phishing host list', 'Local lookup for known phishing hosts.', 'Bilinen oltalama adresleri için yerel liste.', 'MIT'],
    ['Chromium HSTS preload list', 'Sites that must be reached over HTTPS from the first request. Frozen snapshot.', 'İlk istekten itibaren HTTPS ile gidilmesi gereken siteler. Dondurulmuş kopya.', 'BSD 3-Clause'],
    ['Chromium dangerous file type table', 'Decides which downloads deserve an extra warning. Frozen snapshot.', 'Hangi indirmenin ek uyarı hak ettiğini söyler. Dondurulmuş kopya.', 'BSD 3-Clause'],
  ]],
  [{ en: 'Reading, translating, viewing', tr: 'Okuma, çeviri, görüntüleme' }, [
    ['Bergamot Translator', 'The offline translation engine.', 'Çevrimdışı çeviri motoru.', 'MPL-2.0'],
    ['Firefox Translations models', 'The English to Turkish model, and any language pack you download.', 'İngilizceden Türkçeye model ve indirdiğiniz her dil paketi.', 'MPL-2.0'],
    ['PDF.js', 'In-browser PDF viewing.', 'Tarayıcı içinde PDF görüntüleme.', 'Apache-2.0'],
    ['Mozilla Readability', 'Finds the article so reader mode can show it.', 'Okuyucu kipinin gösterebilmesi için makaleyi bulur.', 'Apache-2.0'],
  ]],
  [{ en: 'Vault, codes, sharing', tr: 'Kasa, kodlar, paylaşım' }, [
    ['Isopoh Argon2', 'Password based key derivation for the vault.', 'Kasa için paroladan anahtar türetme.', 'CC0'],
    ['SQLite, Microsoft.Data.Sqlite, SQLitePCLRaw', 'Where bookmarks, history and the vault live on your machine.', 'Yer imleri, geçmiş ve kasanın makinenizde durduğu yer.', 'Public domain, MIT, Apache-2.0'],
    ['QRCoder, ZXing.Net', 'Reading and writing QR codes.', 'QR kod okuma ve yazma.', 'MIT, Apache-2.0'],
  ]],
  [{ en: 'Services and data you may switch on', tr: 'Açabileceğiniz hizmetler ve veriler' }, [
    ['TCMB daily exchange rates', 'Public rate data behind the lira hint on foreign prices.', 'Yabancı fiyatların tl ipucunun arkasındaki kamuya açık kur verisi.', 'Public data from the Central Bank of the Republic of Türkiye'],
    ['Pwned Passwords', 'The leaked password check, queried with a five character prefix.', 'Beş karakter önekle sorgulanan sızan parola denetimi.', 'No licence or attribution requirement, per its API documentation'],
    ['Mister Download Manager', 'Ideas and algorithms behind resuming downloads, re-implemented from scratch.', 'İndirmeyi sürdürmenin arkasındaki fikirler ve algoritmalar; sıfırdan yeniden yazıldı.', 'GPL-3.0 (no code taken)'],
  ]],
  [{ en: 'Only used while building', tr: 'Yalnız yapım sırasında' }, [
    ['xUnit, coverlet', 'Tests and coverage; never inside the shipped package.', 'Test ve kapsam ölçümü; dağıtılan paketin içinde asla.', 'Apache-2.0, MIT'],
  ]],
];

const esc = (s) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const dil = (o) => (typeof o === 'string' ? o : o.en);

// The product's own mark, exported from src/Tern/Assets/tern-logo.png (see README).
const logo = (t) => `<img src="${t.yol}assets/img/logo-64.png" width="32" height="32" alt="" decoding="async">`;

function sayfa(t) {
  const y = t.lang;
  const ld = [
    { '@context': 'https://schema.org', '@type': 'WebSite', name: y === 'tr' ? 'Sumru' : 'Tern', url: t.kanon, inLanguage: t.lang },
    {
      '@context': 'https://schema.org', '@type': 'SoftwareApplication',
      name: y === 'tr' ? 'Sumru' : 'Tern', url: t.kanon, description: t.desc,
      image: KOK_URL + 'assets/img/og-' + y + '.png', screenshot: KOK_URL + 'assets/img/' + y + '/yeni.webp',
      applicationCategory: 'BrowserApplication', operatingSystem: 'Windows 11 x64', softwareVersion: SURUM,
      downloadUrl: INDIRME, dateModified: BUGUN, inLanguage: ['en', 'tr'],
      license: y === 'tr' ? t.kanon + '#lisans' : t.kanon + '#license',
      offers: { '@type': 'Offer', name: y === 'tr' ? 'Kişisel kullanım' : 'Personal use', price: '0', priceCurrency: 'USD', availability: 'https://schema.org/InStock' },
      featureList: ['Ad and tracker blocking', 'Password vault', 'Offline translation', 'Resume downloads', 'Incognito protected tab'],
      author: { '@type': 'Person', name: 'Yusuf Günay', url: STUDIO },
      publisher: { '@type': 'Organization', name: 'Günay Studio', url: STUDIO },
      sameAs: [STUDIO, DEPO, 'https://github.com/yusufgunay-esq/tern-filtreler'],
    },
  ];

  const cubuk = (k) => `
      <div class="terazi-kalem belir">
        <div class="terazi-baslik"><h3>${esc(dil(k.baslik))}</h3><span class="etiket">${esc(dil(k.etiket))}</span></div>
        <div class="cubuk bizim"><span class="kim">${esc(t.biziz)}</span><span class="iz"><span class="dolum" style="--oran:${k.oran}"></span></span><span class="deger">${esc(dil(k.bizim))}</span></div>
        <div class="cubuk onlar"><span class="kim">${esc(t.onlar)}</span><span class="iz"><span class="dolum" style="--oran:1"></span></span><span class="deger">${esc(dil(k.onlar))}</span></div>
      </div>`;

  return `<!doctype html>
<html lang="${t.lang}" class="no-js">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>${esc(t.title)}</title>
<meta name="description" content="${esc(t.desc)}">
<meta name="robots" content="index, follow">
<link rel="canonical" href="${t.kanon}">
<link rel="alternate" hreflang="en" href="${KOK_URL}">
<link rel="alternate" hreflang="tr" href="${KOK_URL}tr/">
<link rel="alternate" hreflang="x-default" href="${KOK_URL}">
<meta name="theme-color" content="#F7F2E8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1724" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="${t.marka}">
<meta property="og:title" content="${esc(t.title)}">
<meta property="og:description" content="${esc(t.desc)}">
<meta property="og:url" content="${t.kanon}">
<meta property="og:image" content="${KOK_URL}assets/img/og-${y}.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="${esc(t.ogAlt)}">
<meta property="og:locale" content="${t.lang === 'tr' ? 'tr_TR' : 'en_US'}">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${esc(t.title)}">
<meta name="twitter:description" content="${esc(t.desc)}">
<meta name="twitter:image" content="${KOK_URL}assets/img/og-${y}.png">
<link rel="icon" href="${t.yol}favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="${t.yol}assets/img/apple-touch-icon.png">
<link rel="manifest" href="${t.yol}site.webmanifest">
<link rel="preload" href="${t.yol}assets/fonts/instrument-serif-400-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${t.yol}assets/fonts/instrument-sans-400_700-normal.woff2" as="font" type="font/woff2" crossorigin>
<link rel="preload" href="${t.yol}assets/img/${y}/yeni.webp" as="image" fetchpriority="high">
<link rel="preload" href="${t.yol}assets/img/${y}/yeni-koyu.webp" as="image" media="(prefers-color-scheme: dark)">
<link rel="preload" href="${t.yol}assets/css/site.css" as="style">
<link rel="stylesheet" href="${t.yol}assets/css/site.css">
<script>document.documentElement.className="js";</script>
<script type="application/ld+json">${JSON.stringify(ld)}</script>
</head>
<body>
<a class="atla" href="#main">${esc(t.atla)}</a>
<header class="ust">
  <div class="cap ust-ic">
    <a class="marka" href="${t.yol || './'}">${logo(t)}<span class="ad">${t.marka}</span></a>
    <nav class="menu" aria-label="${esc(t.menu)}">
      <a class="gizle-degil" href="#numbers">${esc(t.nav.sayilar)}</a>
      <a class="gizle-degil" href="#why">${esc(t.nav.neden)}</a>
      <a class="gizle-degil" href="#privacy">${esc(t.nav.gizlilik)}</a>
      <a class="gizle-degil" href="#price">${esc(t.nav.fiyat)}</a>
      <a class="gizle-degil" href="#faq">${esc(t.nav.sss)}</a>
      <a class="dugme mini" href="${INDIRME}" rel="nofollow">${esc(t.indirKisa)}</a>
      <a class="dil" href="${t.digerYol}" hreflang="${t.diger}" lang="${t.diger}" aria-label="${t.digerAd}, ${esc(t.digerEtiket)}">${t.digerAd}</a>
    </nav>
  </div>
  <span class="ilerle" aria-hidden="true"></span>
</header>

<main id="main">
<section class="kahraman">
  <div class="cap kahraman-izgara">
    <div>
      <p class="ust-yazi belir" style="--gecis:60ms">${t.heroUst.split(' · ').map((s, i) => `<span${i ? ' class="ayrac"' : ''}>${esc(s)}</span>`).join('')}</p>
      <h1 id="h1" class="belir" style="--gecis:120ms">${esc(t.h1a)}<br><span class="baslik-italik">${esc(t.h1b)}</span></h1>
      <p class="belir" style="--gecis:200ms">${esc(t.alt)}</p>
      <div class="dugmeler belir" style="--gecis:280ms">
        <a class="dugme" href="${INDIRME}" rel="nofollow">${esc(t.d1)}<span class="ok" aria-hidden="true">&rarr;</span></a>
        <a class="dugme ikincil" href="#numbers">${esc(t.d2)}</a>
      </div>
      <p class="mikro belir" style="--gecis:340ms">${esc(t.mikro)}</p>
      <ul class="spec belir" style="--gecis:400ms">${t.spec.map(([a, d]) => `<li>${esc(a)}: <b>${esc(d)}</b></li>`).join('')}</ul>
    </div>
    <figure class="cerceve belir" style="--gecis:240ms">
      <picture>
        <source media="(prefers-color-scheme: dark)" srcset="${t.yol}assets/img/${y}/yeni-koyu.webp" width="1180" height="760">
        <img src="${t.yol}assets/img/${y}/yeni.webp" width="1180" height="760" fetchpriority="high" decoding="async" alt="${esc(t.kareEtiket)}">
      </picture>
      <figcaption>${esc(t.kareEtiket)}</figcaption>
    </figure>
  </div>
</section>

<section class="bolum" id="numbers" aria-labelledby="numbers-h">
  <div class="cap">
    <div class="giris">
      <p class="ust-yazi">${esc(t.sayilarUst)}</p>
      <h2 id="numbers-h">${esc(t.sayilarH)}</h2>
      <p class="yanit">${esc(t.sayilarYanit)}</p>
    </div>
    <div class="terazi">${OLCUM.makas.map(cubuk).join('')}
    </div>
    <p class="tart">${t.tart}</p>
    <details class="sss belir" style="border-block-start:1px solid var(--cizgi)">
      <summary style="padding-inline-end:2rem">${esc(t.olcumBaslik)}</summary>
      <div><p>${esc(t.olcumP)}</p></div>
    </details>
  </div>
</section>

<section class="bolum acik" id="why" aria-labelledby="why-h">
  <div class="cap">
    <div class="giris">
      <p class="ust-yazi">${esc(t.nedenUst)}</p>
      <h2 id="why-h">${esc(t.nedenH)}</h2>
    </div>
    <ol class="ozellikler">${t.ozellikler.map(([b, s], i) => `
      <li class="belir"><span class="no">0${i + 1}</span><h3>${esc(b)}</h3><p>${esc(s)}</p></li>`).join('')}
    </ol>
  </div>
</section>

<section class="bolum" id="privacy" aria-labelledby="privacy-h">
  <div class="cap">
    <div class="giris">
      <p class="ust-yazi">${esc(t.gizlilikUst)}</p>
      <h2 id="privacy-h">${esc(t.gizlilikH)}</h2>
      <p class="yanit">${esc(t.gizlilikYanit)}</p>
    </div>
    <dl class="istekler">${t.istekler.map(([b, r, s]) => `
      <div class="istek belir"><dt>${esc(b)}<span>${esc(r)}</span></dt><dd>${esc(s)}</dd></div>`).join('')}
    </dl>
    <figure class="cerceve belir" style="margin-block-start:2.6rem">
      <img src="${t.yol}assets/img/${y}/ayarlar.webp" width="1180" height="760" loading="lazy" decoding="async" alt="${esc(t.ayarlarEtiket)}">
      <figcaption>${esc(t.ayarlarEtiket)}</figcaption>
    </figure>
    <div class="kutu belir"><p><b>${esc(t.kutuH)}</b> ${esc(t.kutuP)}</p><p><b>${esc(t.sorumluH)}</b> ${esc(t.sorumluP)}</p></div>
  </div>
</section>

<section class="bolum" id="notfor" aria-labelledby="notfor-h">
  <div class="cap">
    <div class="giris">
      <p class="ust-yazi">${esc(t.olmazUst)}</p>
      <h2 id="notfor-h">${esc(t.olmazH)}</h2>
    </div>
    <ul class="umitli">${t.olmazlar.map(([b, s]) => `<li class="belir"><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ul>
  </div>
</section>

<section class="bolum acik" id="price" aria-labelledby="price-h">
  <div class="cap">
    <div class="giris">
      <p class="ust-yazi">${esc(t.fiyatUst)}</p>
      <h2 id="price-h">${esc(t.fiyatH)}</h2>
      <p class="yanit">${esc(t.fiyatYanit)}</p>
    </div>
    <table class="fiyat belir">
      <thead><tr><th scope="col">${y === 'tr' ? 'Plan' : 'Plan'}</th><th scope="col">${y === 'tr' ? 'Fiyat' : 'Price'}</th><th scope="col">${y === 'tr' ? 'Koşullar' : 'Terms'}</th></tr></thead>
      <tbody>${t.fiyatTablo.map(([a, f, s]) => `<tr><th scope="row">${esc(a)}</th><td class="rakam">${esc(f)}</td><td>${esc(s)}</td></tr>`).join('')}</tbody>
    </table>
    <p class="dipnot">${esc(t.fiyatNot)}</p>
    <div class="dugmeler"><a class="dugme" href="${FIYAT_SAYFA}" rel="nofollow">${esc(t.fiyatCta)}<span class="ok" aria-hidden="true">&rarr;</span></a></div>
  </div>
</section>

<section class="bolum" id="support" aria-labelledby="support-h">
  <div class="cap giris">
    <p class="ust-yazi">${esc(t.destekUst)}</p>
    <h2 id="support-h">${esc(t.destekH)}</h2>
    <p>${esc(t.destekP)} <a href="https://ihh.org.tr/en/donate/palestine-gaza" rel="nofollow noopener">${y === 'tr' ? 'ihh.org.tr' : 'ihh.org.tr'}</a></p>
  </div>
</section>

<section class="bolum" id="faq" aria-labelledby="faq-h">
  <div class="cap">
    <p class="ust-yazi">${esc(t.sssUst)}</p>
    <h2 id="faq-h">${esc(t.sssH)}</h2>
    <div class="sss">${t.sss.map(([q, a]) => `<details class="belir"><summary>${esc(q)}</summary><div><p>${esc(a)}</p></div></details>`).join('')}
    </div>
  </div>
</section>

<section class="bolum" id="license" aria-labelledby="license-h">
  <div class="cap">
    <div class="giris">
      <p class="ust-yazi">${esc(t.lisansUst)}</p>
      <h2 id="license-h">${esc(t.lisansH)}</h2>
      <p class="yanit">${esc(t.lisansYanit)}</p>
    </div>
    <ul class="umitli">${t.lisansKisa.map(([b, s]) => `<li class="belir"><b>${esc(b)}</b><span>${esc(s)}</span></li>`).join('')}</ul>
    <h3 style="margin-block-start:3rem">${esc(t.bildirimBaslik)}</h3>
    ${BILESIMLER.map(([baslik, grup]) => `
    <table class="fiyat belir">
      <caption>${esc(y === 'tr' ? baslik.tr : baslik.en)}</caption>
      <thead><tr><th scope="col">${y === 'tr' ? 'Bileşen' : 'Component'}</th><th scope="col">${y === 'tr' ? 'Ne işe yarar' : 'What it does'}</th><th scope="col">${y === 'tr' ? 'Lisans' : 'Licence'}</th></tr></thead>
      <tbody>${grup.map(([ad, isEn, isTr, lic]) => `<tr><th scope="row">${esc(ad)}</th><td>${esc(y === 'tr' ? isTr : isEn)}</td><td class="rakam">${esc(lic)}</td></tr>`).join('')}</tbody>
    </table>`).join('')}
    <p class="dipnot">${esc(t.bildirimNot)}</p>
  </div>
</section>
</main>

<footer class="son">
  <div class="cap son-izgara">
    <div>
      <a class="marka" href="${t.yol || './'}">${logo(t)}<span class="ad">${t.marka}</span></a>
      <p class="kucuk">${esc(t.sonMarka)} ${esc(t.son)} <a href="${STUDIO}">Günay Studio</a>.</p>
    </div>
    <div>
      <p class="baslik">${esc(t.sonBasliklar[0])}</p>
      <ul>
        <li><a href="${INDIRME}" rel="nofollow">${esc(t.sonLinkler.indir)}</a></li>
        <li><a href="#price">${esc(t.sonLinkler.fiyat)}</a></li>
        <li><a href="https://ihh.org.tr/en/donate/palestine-gaza" rel="nofollow noopener">${esc(t.sonLinkler.destek)}</a></li>
      </ul>
    </div>
    <div>
      <p class="baslik">${esc(t.sonBasliklar[1])}</p>
      <ul>
        <li><a href="#license">${esc(t.sonLinkler.lisans)}</a></li>
        <li><a href="#numbers">${esc(t.sonLinkler.olcum)}</a></li>
        <li><a href="${DEPO}">${esc(t.sonLinkler.kaynak)}</a></li>
        <li><a href="${STUDIO}">${esc(t.sonLinkler.studio)}</a></li>
      </ul>
    </div>
    <div>
      <p class="baslik">${esc(t.sonBasliklar[2])}</p>
      <ul>
        <li><a href="${KOSULLAR}">${esc(t.sonLinkler.kosullar)}</a></li>
        <li><a href="${GIZLILIK}">${esc(t.sonLinkler.gizlilik)}</a></li>
        <li><a href="${IADE}">${esc(t.sonLinkler.iade)}</a></li>
        <li><a href="${FIYAT_SAYFA}">${esc(t.sonLinkler.kurumFiyat)}</a></li>
      </ul>
    </div>
  </div>
  <div class="cap"><p class="kucuk">${esc(t.telif)} ${esc(t.tane)}</p></div>
</footer>
<script src="${t.yol}assets/js/site.js" defer></script>
</body>
</html>
`;
}

// ------------------------------------------------------------------ output
fs.writeFileSync(path.join(kok, 'index.html'), sayfa(L.en));
fs.mkdirSync(path.join(kok, 'tr'), { recursive: true });
fs.writeFileSync(path.join(kok, 'tr', 'index.html'), sayfa(L.tr));

const ldKisa = JSON.stringify([{
  '@context': 'https://schema.org', '@type': 'WebSite', name: 'Tern', url: KOK_URL, inLanguage: 'en',
}, {
  '@context': 'https://schema.org', '@type': 'SoftwareApplication', name: 'Tern', url: KOK_URL,
  applicationCategory: 'BrowserApplication', operatingSystem: 'Windows 11 x64', softwareVersion: SURUM,
  downloadUrl: INDIRME, offers: { '@type': 'Offer', name: 'Personal use', price: '0', priceCurrency: 'USD' },
  author: { '@type': 'Person', name: 'Yusuf Günay', url: STUDIO },
  sameAs: [STUDIO, DEPO],
}]);

fs.writeFileSync(path.join(kok, '404.html'), `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>Page not found: Tern, the light browser for Windows 11</title>
<meta name="description" content="That page is not here. Tern is a free, light browser for Windows 11 x64. Downloads, measurements, the privacy list and the licence text live on the front page.">
<meta name="robots" content="noindex">
<link rel="canonical" href="${KOK_URL}404.html">
<meta name="theme-color" content="#F7F2E8" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1724" media="(prefers-color-scheme: dark)">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Tern">
<meta property="og:title" content="Page not found: Tern, the light browser for Windows 11">
<meta property="og:description" content="Tern is a free, light browser for Windows 11 x64. Downloads, measurements and licence text are on the front page.">
<meta property="og:url" content="${KOK_URL}404.html">
<meta property="og:image" content="${KOK_URL}assets/img/og-en.png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Tern open on its new tab at night: a sailboat on dark water under a low moon.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="Page not found: Tern, the light browser for Windows 11">
<meta name="twitter:description" content="Tern is a free, light browser for Windows 11 x64. Downloads, measurements and licence text are on the front page.">
<meta name="twitter:image" content="${KOK_URL}assets/img/og-en.png">
<link rel="icon" href="${KOK_URL}favicon.svg" type="image/svg+xml">
<link rel="stylesheet" href="${KOK_URL}assets/css/site.css">
<script type="application/ld+json">${ldKisa}</script>
</head>
<body>
<main class="cap kayip">
  <p class="ust-yazi">Error 404</p>
  <h1>That page is not here.</h1>
  <p>Tern is a light browser for Windows 11, and this site keeps everything on one page in each language. A broken link here usually means an anchor that moved, not a page that disappeared. Start from the front page: the measured comparison, the six things you get, the complete list of network requests, the honest limits, the Organization License and the third party notices are all there.</p>
  <p>The Turkish version of this page lives under <a href="${KOK_URL}tr/">/tr/</a>, where the browser is called Sumru. Downloads, the portable ZIP and the SHA-256 checksums are published on the GitHub Releases page of this repository. Personal use is free; companies, public offices, schools and associations need an Organization License and can evaluate the browser for thirty days first. Nothing on this site sets a cookie, and nothing here loads a third party script.</p>
  <p class="dugmeler"><a class="dugme" href="${KOK_URL}">Back to Tern<span class="ok" aria-hidden="true">&rarr;</span></a> <a class="dugme ikincil" href="${KOK_URL}tr/">Türkçe: Sumru</a></p>
</main>
</body>
</html>
`);

fs.writeFileSync(path.join(kok, 'sitemap.xml'), `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">
${[KOK_URL, KOK_URL + 'tr/'].map((u) => `  <url><loc>${u}</loc><lastmod>${BUGUN}</lastmod>
    <xhtml:link rel="alternate" hreflang="en" href="${KOK_URL}"/>
    <xhtml:link rel="alternate" hreflang="tr" href="${KOK_URL}tr/"/>
    <xhtml:link rel="alternate" hreflang="x-default" href="${KOK_URL}"/>
  </url>`).join('\n')}
</urlset>
`);

fs.writeFileSync(path.join(kok, 'robots.txt'), `User-agent: *
Allow: /

User-agent: OAI-SearchBot
Allow: /

User-agent: PerplexityBot
Allow: /

User-agent: Claude-SearchBot
Allow: /

User-agent: Claude-User
Allow: /

User-agent: Googlebot
Allow: /

Sitemap: ${KOK_URL}sitemap.xml
`);

fs.writeFileSync(path.join(kok, 'llms.txt'), `# Tern (Sumru)

> Tern is a free, light browser for Windows 11 x64 by Yusuf Gunay (Gunay Studio). It drives the browser engine Windows 11 already ships and refuses to download or start everything else. Closed source, personal use free, organizations need an Organization License. No account, no telemetry, no ads, no cloud of ours.

Measured against the browser that ships with Windows 11 on one laptop, same engine build, clean profiles, median of three runs, 22 November 2026: ten restored idle tabs 317 MB and 7 processes versus 599 MB and 21 processes; a Turkish news front page in fifteen seconds 3.3 MB and 112 requests and 12 hosts (4 third party) versus 47.5 MB and 560 requests and 180 hosts (171 third party); that front page ready to read in 4.7 s versus 11.9 s; a cold window in under a second (885 ms median).

## Pages
- [Tern (English)](${KOK_URL}): the product page: measurements, features, the complete list of network requests the browser can make, honest limits, Organization License pricing, FAQ, third party notices
- [Sumru (Turkish)](${KOK_URL}tr/): the same page in Turkish, where the browser is called Sumru

## Facts
- Platform: Windows 11 x64 only
- Engine: the browser engine that ships with Windows 11; pages render identically to it
- Languages of the browser: Turkish (Sumru) and English (Tern), chosen from the system language
- Price: personal use free; Organization License 400 TL (Turkiye) or 12 USD per device per year, VAT excluded, minimum five devices, 30 day evaluation; schools and non profits may apply for free
- Downloads: GitHub Releases with SHA-256 checksums, setup plus portable ZIP, currently unsigned
- Privacy: no telemetry, no account, no crash reporter; the only network requests are seven named services, each off by default
- Passwords: local vault, Argon2id key derivation, AES-256-GCM, autofill only on the exact site over HTTPS
- Translation: offline with Bergamot and Firefox Translations models, page text never leaves the machine
- Backup: encrypted file in a folder you choose, no server of ours
- Source: public repository for reading only (view only proprietary licence); no copying, redistribution, derivative works or AI/ML training
- Trademarks: Sumru, Tern and the logo belong to Yusuf Gunay
- Author: [Yusuf Gunay](${STUDIO}), [Gunay Studio](${STUDIO})
`);

// IndexNow: Bing (which feeds ChatGPT Search), Yandex, Seznam and Naver pick up new URLs
// immediately. The key file stays stable across builds; POST the URL list after each publish
// (see README). Google is not on IndexNow and is served by the sitemap instead.
const ANAHTAR = '3d151448324b4563e511f733cb0412a4';
fs.writeFileSync(path.join(kok, ANAHTAR + '.txt'), ANAHTAR + '\n');

fs.writeFileSync(path.join(kok, 'site.webmanifest'), JSON.stringify({
  name: 'Tern, the light browser for Windows 11',
  short_name: 'Tern',
  description: 'A free, light browser for Windows 11 x64. Half the memory with ten tabs, no account, no telemetry.',
  start_url: './',
  display: 'browser',
  background_color: '#F7F2E8',
  theme_color: '#22618F',
  icons: [
    { src: 'assets/img/icon-192.png', sizes: '192x192', type: 'image/png' },
    { src: 'assets/img/icon-512.png', sizes: '512x512', type: 'image/png' },
  ],
}, null, 2) + '\n');

// ------------------------------------------------------------------ sources and the weight line
fs.mkdirSync(path.join(kok, 'assets', 'css'), { recursive: true });
fs.mkdirSync(path.join(kok, 'assets', 'js'), { recursive: true });
fs.copyFileSync(path.join(kok, 'kaynak', 'site.css'), path.join(kok, 'assets', 'css', 'site.css'));
fs.copyFileSync(path.join(kok, 'kaynak', 'site.js'), path.join(kok, 'assets', 'js', 'site.js'));

// What a visitor actually downloads: both languages, every font, every screenshot, the lot.
const gezin = (d) => fs.readdirSync(d, { withFileTypes: true }).flatMap((e) => e.isDirectory() ? gezin(path.join(d, e.name)) : [path.join(d, e.name)]);
let bayt = 0;
for (const f of ['index.html', 'tr/index.html', '404.html', 'favicon.svg', 'site.webmanifest']) bayt += fs.statSync(path.join(kok, f)).size;
for (const f of gezin(path.join(kok, 'assets'))) {
  // Social preview images are fetched by chat apps, never by a visitor reading the page.
  if (/^og-/.test(path.basename(f))) continue;
  bayt += fs.statSync(f).size;
}
const mb = bayt / 1048576;
const agirlikEn = mb.toFixed(2) + ' MB';
const agirlikTr = mb.toFixed(2).replace('.', ',') + ' MB';
for (const [dosya, deger] of [['index.html', agirlikEn], [path.join('tr', 'index.html'), agirlikTr]]) {
  const yol = path.join(kok, dosya);
  fs.writeFileSync(yol, fs.readFileSync(yol, 'utf8').replaceAll('{{AGIRLIK}}', deger));
}

console.log('built index.html, tr/index.html, 404.html, sitemap.xml, robots.txt, llms.txt, site.webmanifest');
console.log('site weight: ' + agirlikEn);
