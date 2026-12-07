(() => {
  "use strict";
  const config = roseDiagnostic;
  const byId = (id) => document.getElementById(id);
  const report = byId("report");
  const status = byId("test-status");
  const copy = byId("copy");
  const repeat = byId("repeat");
  const results = new Map();
  const createdUrls = new Set();
  const format = new Intl.NumberFormat("fa-IR");
  const requestLimit = 24_000;
  const sampleLimit = 1_000_000;
  const diagUrl = (path, marker) => new URL(path + (marker ? `?rose-diagnostic=${marker}-31` : ""), location.origin).href;
  const elapsed = (start) => Math.round(performance.now() - start);
  const failure = (message) => Object.assign(new Error(message), { diagnostic: true });
  const bytesText = (size) => `${format.format(size)} بایت`;
  const timeText = (time) => `${format.format(time)} میلی‌ثانیه`;

  function timings(entry) {
    if (!entry) return null;
    const duration = (start, end) => start > 0 && end > start ? Math.round(end - start) : null;
    return { protocol: entry.nextHopProtocol || null,
      dnsMs: duration(entry.domainLookupStart, entry.domainLookupEnd), connectMs: duration(entry.connectStart, entry.connectEnd),
      tlsMs: duration(entry.secureConnectionStart, entry.connectEnd), firstByteMs: duration(entry.requestStart, entry.responseStart),
      totalMs: Math.round(entry.duration), redirectCount: entry.redirectCount ?? null,
      transferBytes: entry.transferSize ?? null, encodedBytes: entry.encodedBodySize ?? null, bodyBytes: entry.decodedBodySize ?? null,
      localCachePossible: entry.transferSize === 0 && entry.decodedBodySize > 0, workerInvolved: entry.workerStart > 0 };
  }

  function addRow(key, title) {
    if (byId(`result-${key}`)) return;
    const row = document.createElement("li");
    const field = document.createElement("output");
    field.id = `result-${key}`;
    row.append(`${title} · `, field);
    byId("checks").append(row);
  }

  const names = { A: "فایل مستقیم", B: "عکس تعبیه‌شده", C: "بستهٔ دسته", D: "عکس بومی مرورگر",
    navigation: "HTML و JavaScript همین صفحه", release: "نسخهٔ فعلی انتشار", worker: "وضعیت Service Worker و شبکه",
    smallFile: "فایل متنی کوچک", preview: "پیش‌نمایش ۳۰۰ پیکسلی", standard: "عکس استاندارد ۷۲۰ پیکسلی",
    full: "عکس اصلی ۱۴۴۸ پیکسلی", menu: "دریافت HTML منوی اصلی", menuScript: "دریافت JavaScript منوی اصلی" };
  for (const [key, name] of Object.entries(names)) addRow(key, name);

  function renderReport() {
    const lines = [`گزارش رز ۳٫۱ · ${config.build}`, `دامنه ${location.hostname}`, `زمان ${new Date().toISOString()}`,
      "حالت مرورگر را جداگانه بنویسید: عادی یا ناشناس.", "زمان DNS یا TLS با مقدار null در مرورگر قابل اندازه‌گیری نبود."];
    for (const [key, title] of Object.entries(names)) {
      const value = results.get(key);
      lines.push(`${title} · ${value ? value.message + " " + JSON.stringify(value.details) : "در حال آزمون"}`);
    }
    report.value = lines.join("\n");
  }

  function record(key, ok, message, details = {}) {
    const field = byId(`result-${key}`);
    field.dataset.status = ok ? "pass" : "fail";
    field.textContent = message;
    results.set(key, { ok, message, details });
    renderReport();
  }

  function photoMessage(width, height, bytes, ms) {
    return `رمزگشایی شد · ${format.format(width)} × ${format.format(height)}${bytes ? ` · ${bytesText(bytes)}` : ""} · ${timeText(ms)}`;
  }

  function controlled(task, ms = requestLimit) {
    let timer;
    return Promise.race([task, new Promise((_, reject) => {
      timer = setTimeout(() => reject(failure("تا مهلت آزمون کامل نشد")), ms);
    })]).finally(() => clearTimeout(timer));
  }

  async function download(path, details, { marker, max = sampleLimit, type } = {}) {
    const start = performance.now();
    const url = diagUrl(path, marker);
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), requestLimit);
    details.path = path;
    details.downloadedBytes = 0;
    try {
      const response = await fetch(url, { cache: "no-store", mode: "same-origin", credentials: "omit", redirect: "manual", signal: controller.signal });
      if (response.type === "opaqueredirect") throw failure("پاسخ تغییر مسیر داد");
      details.http = response.status;
      details.type = response.headers.get("Content-Type");
      details.cache = response.headers.get("CF-Cache-Status");
      details.age = response.headers.get("Age");
      details.declaredBytes = Number(response.headers.get("Content-Length")) || null;
      details.headersMs = elapsed(start);
      if (!response.ok) throw failure(`پاسخ HTTP ${response.status}`);
      if (type && !details.type?.toLowerCase().startsWith(type)) throw failure("نوع محتوای پاسخ با فایل مورد انتظار متفاوت است");
      if (details.declaredBytes > max || !response.body) throw failure("اندازه یا بدنهٔ پاسخ معتبر نیست");
      const reader = response.body.getReader();
      const parts = [];
      for (;;) {
        const { done, value } = await reader.read();
        if (done) break;
        details.downloadedBytes += value.byteLength;
        if (details.downloadedBytes > max) { await reader.cancel(); throw failure("بیش از سقف اندازهٔ آزمون"); }
        parts.push(value);
      }
      details.downloadMs = elapsed(start);
      const body = await new Blob(parts).arrayBuffer();
      details.timing = timings(performance.getEntriesByName(url).at(-1));
      return body;
    } catch (error) {
      if (controller.signal.aborted) throw failure("دریافت تا مهلت ۲۴ ثانیه کامل نشد");
      throw error;
    } finally { clearTimeout(timer); controller.abort(); }
  }

  function binary(base64) {
    return Uint8Array.from(atob(base64), (value) => value.charCodeAt(0));
  }

  async function compareBytes(body, expected) {
    if (body.byteLength !== expected.bytes) throw failure("تعداد بایت‌ها با فایل آزمون مطابقت ندارد");
    const hash = new Uint8Array(await crypto.subtle.digest("SHA-256", body));
    if (Array.from(hash, (b) => b.toString(16).padStart(2, "0")).join("") !== expected.sha256) {
      throw failure("محتوای دریافت‌شده با فایل آزمون مطابقت ندارد");
    }
  }

  async function decode(image, expected) {
    try { await controlled(image.decode()); }
    catch (error) { throw error.diagnostic ? error : failure("مرورگر نتوانست تصویر را رمزگشایی کند"); }
    const { naturalWidth: width, naturalHeight: height } = image;
    if (width !== expected.width || height !== expected.height) throw failure("ابعاد تصویر با نمونهٔ مرجع مطابقت ندارد");
    return { width, height, opacity: getComputedStyle(image).opacity, filter: getComputedStyle(image).filter };
  }

  async function loadPhoto(body, expected, target) {
    await compareBytes(body, expected);
    const image = new Image();
    image.alt = "عکس آزمایشی محصول رز";
    const url = URL.createObjectURL(new Blob([body], { type: "image/webp" }));
    createdUrls.add(url);
    image.src = url;
    const result = await decode(image, expected);
    if (target) target.append(image);
    else { URL.revokeObjectURL(url); createdUrls.delete(url); }
    return result;
  }

  async function observeNative(details, start) {
    const image = byId("native");
    const result = await decode(image, config.photos.premium);
    const entry = performance.getEntriesByName(diagUrl(config.nativePath)).at(-1);
    Object.assign(details, result, { timing: timings(entry), currentSrc: new URL(image.currentSrc).pathname,
      downloadedBytes: entry?.encodedBodySize || null, identity: "نشانی و ابعاد بررسی شد. مرورگر بایت‌های img را به اسکریپت نمی‌دهد." });
    return photoMessage(result.width, result.height, details.downloadedBytes, Math.round(entry?.duration ?? elapsed(start)));
  }

  async function measure(key, task) {
    const details = {};
    const start = performance.now();
    const field = byId(`result-${key}`);
    field.textContent = "در حال آزمون…";
    delete field.dataset.status;
    try {
      const message = await task(details, start);
      details.totalMs = elapsed(start);
      record(key, true, message, details);
    } catch (error) {
      details.totalMs = elapsed(start);
      details.errorKind = error.name === "AbortError" ? "مهلت" : error.name === "TypeError" ? "درخواست شبکه" : "آزمون";
      const message = error.diagnostic ? error.message : "درخواست یا پردازش آزمون کامل نشد. مرورگر علت دقیق شبکه را اعلام نکرد.";
      if (key === "D" && byId("native").complete && !byId("native").naturalWidth) byId("native").dataset.failed = "";
      record(key, false, `${message} · ${timeText(details.totalMs)}`, details);
    }
  }

  async function checkPhoto(key, photo, target) {
    await measure(key, async (details, start) => {
      const body = await download(photo.path, details, { type: "image/webp", marker: key === "A" ? "fetch" : undefined });
      const dimensions = await loadPhoto(body, photo, target);
      Object.assign(details, dimensions, { sha256Matches: true });
      return photoMessage(dimensions.width, dimensions.height, body.byteLength, elapsed(start));
    });
  }

  function markNavigation(details) {
    const navigation = performance.getEntriesByType("navigation")[0];
    details.timing = timings(navigation);
    details.javascript = true;
    details.secureContext = isSecureContext;
    details.documentBytes = navigation?.decodedBodySize || null;
    return `صفحه رسید و JavaScript اجرا شد${details.timing?.protocol ? ` · ${details.timing.protocol}` : ""}`;
  }

  async function run() {
    copy.disabled = false;
    repeat.disabled = true;
    results.clear();
    for (const url of createdUrls) URL.revokeObjectURL(url);
    createdUrls.clear();
    for (const key of ["A", "C"]) byId(`photo-${key}`).querySelector("img")?.remove();
    status.textContent = "آزمون در حال اجراست. نتیجه‌ها به‌تدریج ظاهر می‌شوند.";
    renderReport();
    const basic = [
      measure("navigation", markNavigation),
      measure("worker", async (details) => {
        const sw = navigator.serviceWorker;
        details.controlled = Boolean(sw?.controller);
        details.registrations = sw ? await controlled(sw.getRegistrations().then((items) => items.length), 3000).catch(() => null) : null;
        details.onlineReported = navigator.onLine;
        details.saveData = navigator.connection?.saveData ?? null;
        details.effectiveType = navigator.connection?.effectiveType ?? null;
        return details.controlled ? "این صفحه تحت کنترل Service Worker است" : "کنترل فعال Service Worker روی این صفحه دیده نشد";
      }),
      measure("D", observeNative),
      measure("B", async (details, start) => {
        const image = byId("embedded");
        const body = binary(image.getAttribute("src").split(",")[1]);
        await compareBytes(body, config.photos.premium);
        const dim = await decode(image, config.photos.premium);
        Object.assign(details, dim, { embeddedBytes: body.byteLength, sha256Matches: true, separateImageRequest: false });
        return photoMessage(dim.width, dim.height, body.byteLength, elapsed(start));
      }),
      measure("release", async (details) => {
        const body = await download("/release.json", details, { type: "application/json", max: 8000 });
        const release = JSON.parse(new TextDecoder().decode(body));
        if (!/^\d+-[a-f0-9]{12}$/.test(release.version ?? "")) throw failure("نسخهٔ معتبر در پاسخ پیدا نشد");
        Object.assign(details, { current: release.version, builtFor: config.version, verified: release.syncStatus === "verified",
          categories: release.categories, products: release.products, mediaEngine: release.mediaEngine });
        if (release.version !== config.version) throw failure("نسخهٔ دریافت‌شده با نسخهٔ درج‌شده در این صفحه متفاوت است");
        return `انتشار ${release.version}`;
      }),
      measure("smallFile", async (details) => {
        const body = await download("/diagnostics-probe.txt", details, { type: "text/plain", max: 8000 });
        if (new TextDecoder().decode(body) !== config.probe) throw failure("محتوای فایل آزمون متفاوت است");
        return `${bytesText(body.byteLength)} دریافت شد`;
      }),
    ];
    await Promise.all(basic);
    await Promise.all([checkPhoto("preview", config.photos.small), checkPhoto("standard", config.photos.standard)]);
    await checkPhoto("A", config.photos.premium, byId("photo-A"));
    await measure("C", async (details, start) => {
      const body = await download(config.pack.path, details, { type: "application/json", max: 280_000 });
      await compareBytes(body, config.pack);
      const pack = JSON.parse(new TextDecoder().decode(body));
      if (pack.category !== "cakes-pastries") throw failure("بستهٔ دسته معتبر نیست");
      let decodedPixelBytes = 0;
      for (const key of ["premium", "sibling"]) {
        const raw = binary(pack.images[key]);
        const dimensions = await loadPhoto(raw, config.photos[key], key === "premium" ? byId("photo-C") : undefined);
        decodedPixelBytes += dimensions.width * dimensions.height * 4;
      }
      Object.assign(details, { packSha256Matches: true, samePremiumBytes: config.photos.premium.bytes, decodedImages: 2,
        estimatedDecodedPixelBytes: decodedPixelBytes, requestsForTwoImages: 1 });
      return `دو عکس رمزگشایی شد · ${bytesText(body.byteLength)} · ${timeText(elapsed(start))}`;
    });
    await Promise.all([checkPhoto("full", config.photos.full), measure("menu", async (details) => {
      const body = await download("/", details, { type: "text/html", marker: "menu" });
      const html = new TextDecoder().decode(body);
      const releasePath = html.match(/<link data-rose-release-menu="\d+"[^>]*\bhref="(\/releases\/[\d\w-]+\/menu\.json)"/)?.[1];
      const image = html.match(/<article class="product-card">[\s\S]*?<img\b[^>]+>/)?.[0];
      const menuScript = html.match(/<script\b[^>]+\bsrc="(\/assets\/menu-[a-zA-Z0-9_-]+\.js)"/)?.[1];
      const firstCardExpectedUpgrade = image?.match(/data-rose-upgrade="(\/assets\/[a-zA-Z0-9._/-]+)"/)?.[1] ?? null;
      Object.assign(details, { releasePath: releasePath ?? null, menuScript: menuScript ?? null,
        firstCardMarkupSource: image ? (/\ssrc="data:/.test(image) ? "پیش‌نمایش داخل HTML" : "نشانی فایل") : null,
        firstCardExpectedUpgrade });
      if (menuScript !== config.menuScript || releasePath !== `/releases/${config.version}/menu.json`) {
        throw failure("نسخهٔ مورد انتظار در HTML منو پیدا نشد");
      }
      return "HTML فعلی منو رسید و در آن مسیر عکس واضح دیده شد";
    })]);
    await measure("menuScript", async (details) => {
      const body = await download(config.menuScript, details, { marker: "main-js" });
      if (!/javascript/i.test(details.type ?? "") || !body.byteLength) throw failure("پاسخ JavaScript منو معتبر نیست");
      return `فایل JavaScript منو رسید · ${bytesText(body.byteLength)}`;
    });
    copy.disabled = false;
    repeat.disabled = false;
    status.textContent = "آزمون پایان یافت. گزارش را کپی کنید و بگویید آن را در مرورگر عادی گرفته‌اید یا ناشناس.";
  }

  repeat.addEventListener("click", () => location.reload());
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(report.value);
      status.textContent = "گزارش کپی شد. آن را در گفت‌وگو ارسال کنید.";
    } catch {
      report.focus();
      report.select();
      status.textContent = "متن گزارش انتخاب شد. از گزینهٔ کپی مرورگر استفاده کنید.";
    }
  });
  void run();
})();
