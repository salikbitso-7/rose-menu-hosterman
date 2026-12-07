(function(){const a=document.createElement("link").relList;if(a&&a.supports&&a.supports("modulepreload"))return;for(const e of document.querySelectorAll('link[rel="modulepreload"]'))r(e);new MutationObserver(e=>{for(const d of e)if(d.type==="childList")for(const i of d.addedNodes)i.tagName==="LINK"&&i.rel==="modulepreload"&&r(i)}).observe(document,{childList:!0,subtree:!0});function s(e){const d={};return e.integrity&&(d.integrity=e.integrity),e.referrerPolicy&&(d.referrerPolicy=e.referrerPolicy),e.crossOrigin==="use-credentials"?d.credentials="include":e.crossOrigin==="anonymous"?d.credentials="omit":d.credentials="same-origin",d}function r(e){if(e.ep)return;e.ep=!0;const d=s(e);fetch(e.href,d)}})();const S="modulepreload",B=function(t){return"/"+t},M={},ct=function(a,s,r){let e=Promise.resolve();if(s&&s.length>0){let w=function(c){return Promise.all(c.map(l=>Promise.resolve(l).then(p=>({status:"fulfilled",value:p}),p=>({status:"rejected",reason:p}))))};document.getElementsByTagName("link");const i=document.querySelector("meta[property=csp-nonce]"),o=i?.nonce||i?.getAttribute("nonce");e=w(s.map(c=>{if(c=B(c),c in M)return;M[c]=!0;const l=c.endsWith(".css"),p=l?'[rel="stylesheet"]':"";if(document.querySelector(`link[href="${c}"]${p}`))return;const b=document.createElement("link");if(b.rel=l?"stylesheet":S,l||(b.as="script"),b.crossOrigin="",b.href=c,o&&b.setAttribute("nonce",o),document.head.appendChild(b),l)return new Promise((n,m)=>{b.addEventListener("load",n),b.addEventListener("error",()=>m(new Error(`Unable to preload CSS for ${c}`)))})}))}function d(i){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=i,window.dispatchEvent(o),!o.defaultPrevented)throw i}return e.then(i=>{for(const o of i||[])o.status==="rejected"&&d(o.reason);return a().catch(d)})};const A=`
<svg
  class="lucide lucide-arrow-down"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 5v14" />
  <path d="m19 12-7 7-7-7" />
</svg>
`;const P=`
<svg
  class="lucide lucide-arrow-up-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 17V7h10" />
  <path d="M17 17 7 7" />
</svg>
`;const N=`
<svg
  class="lucide lucide-arrow-up"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m5 12 7-7 7 7" />
  <path d="M12 19V5" />
</svg>
`;const E=`
<svg
  class="lucide lucide-cake-slice"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M16 13H3" />
  <path d="M16 17H3" />
  <path d="m7.2 7.9-3.388 2.5A2 2 0 0 0 3 12.01V20a1 1 0 0 0 1 1h16a1 1 0 0 0 1-1v-8.654c0-2-2.44-6.026-6.44-8.026a1 1 0 0 0-1.082.057L10.4 5.6" />
  <circle cx="9" cy="7" r="2" />
</svg>
`;const O=`
<svg
  class="lucide lucide-chevron-left"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m15 18-6-6 6-6" />
</svg>
`;const T=`
<svg
  class="lucide lucide-citrus"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M21.66 17.67a1.08 1.08 0 0 1-.04 1.6A12 12 0 0 1 4.73 2.38a1.1 1.1 0 0 1 1.61-.04z" />
  <path d="M19.65 15.66A8 8 0 0 1 8.35 4.34" />
  <path d="m14 10-5.5 5.5" />
  <path d="M14 17.85V10H6.15" />
</svg>
`;const H=`
<svg
  class="lucide lucide-coffee"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M10 2v2" />
  <path d="M14 2v2" />
  <path d="M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1" />
  <path d="M6 2v2" />
</svg>
`;const R=`
<svg
  class="lucide lucide-cooking-pot"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M2 12h20" />
  <path d="M20 12v8a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2v-8" />
  <path d="m4 8 16-4" />
  <path d="m8.86 6.78-.45-1.81a2 2 0 0 1 1.45-2.43l1.94-.48a2 2 0 0 1 2.43 1.46l.45 1.8" />
</svg>
`;const U=`
<svg
  class="lucide lucide-cuboid"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21.12 6.4-6.05-4.06a2 2 0 0 0-2.17-.05L2.95 8.41a2 2 0 0 0-.95 1.7v5.82a2 2 0 0 0 .88 1.66l6.05 4.07a2 2 0 0 0 2.17.05l9.95-6.12a2 2 0 0 0 .95-1.7V8.06a2 2 0 0 0-.88-1.66Z" />
  <path d="M10 22v-8L2.25 9.15" />
  <path d="m10 14 11.77-6.87" />
</svg>
`;const x=`
<svg
  class="lucide lucide-cup-soda"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m6 8 1.75 12.28a2 2 0 0 0 2 1.72h4.54a2 2 0 0 0 2-1.72L18 8" />
  <path d="M5 8h14" />
  <path d="M7 15a6.47 6.47 0 0 1 5 0 6.47 6.47 0 0 0 5 0" />
  <path d="m12 8 1-6h2" />
</svg>
`;const V=`
<svg
  class="lucide lucide-droplet"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22a7 7 0 0 0 7-7c0-2-1-3.9-3-5.5s-3.5-4-4-6.5c-.5 2.5-2 4.9-4 6.5C6 11.1 5 13 5 15a7 7 0 0 0 7 7z" />
</svg>
`;const z=`
<svg
  class="lucide lucide-leaf"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M11 20A7 7 0 0 1 9.8 6.1C15.5 5 17 4.48 19 2c1 2 2 4.18 2 8 0 5.5-4.78 10-10 10Z" />
  <path d="M2 21c0-3 1.85-5.36 5.08-6C9.5 14.52 12 13 13 12" />
</svg>
`;const F=`
<svg
  class="lucide lucide-package-open"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M12 22v-9" />
  <path d="M15.17 2.21a1.67 1.67 0 0 1 1.63 0L21 4.57a1.93 1.93 0 0 1 0 3.36L8.82 14.79a1.655 1.655 0 0 1-1.64 0L3 12.43a1.93 1.93 0 0 1 0-3.36z" />
  <path d="M20 13v3.87a2.06 2.06 0 0 1-1.11 1.83l-6 3.08a1.93 1.93 0 0 1-1.78 0l-6-3.08A2.06 2.06 0 0 1 4 16.87V13" />
  <path d="M21 12.43a1.93 1.93 0 0 0 0-3.36L8.83 2.2a1.64 1.64 0 0 0-1.63 0L3 4.57a1.93 1.93 0 0 0 0 3.36l12.18 6.86a1.636 1.636 0 0 0 1.63 0z" />
</svg>
`;const W=`
<svg
  class="lucide lucide-salad"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M7 21h10" />
  <path d="M12 21a9 9 0 0 0 9-9H3a9 9 0 0 0 9 9Z" />
  <path d="M11.38 12a2.4 2.4 0 0 1-.4-4.77 2.4 2.4 0 0 1 3.2-2.77 2.4 2.4 0 0 1 3.47-.63 2.4 2.4 0 0 1 3.37 3.37 2.4 2.4 0 0 1-1.1 3.7 2.51 2.51 0 0 1 .03 1.1" />
  <path d="m13 12 4-4" />
  <path d="M10.9 7.25A3.99 3.99 0 0 0 4 10c0 .73.2 1.41.54 2" />
</svg>
`;const y=`
<svg
  class="lucide lucide-sandwich"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m2.37 11.223 8.372-6.777a2 2 0 0 1 2.516 0l8.371 6.777" />
  <path d="M21 15a1 1 0 0 1 1 1v2a1 1 0 0 1-1 1h-5.25" />
  <path d="M3 15a1 1 0 0 0-1 1v2a1 1 0 0 0 1 1h9" />
  <path d="m6.67 15 6.13 4.6a2 2 0 0 0 2.8-.4l3.15-4.2" />
  <rect width="20" height="4" x="2" y="11" rx="1" />
</svg>
`;const D=`
<svg
  class="lucide lucide-search"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m21 21-4.34-4.34" />
  <circle cx="11" cy="11" r="8" />
</svg>
`;const Z=`
<svg
  class="lucide lucide-snowflake"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m10 20-1.25-2.5L6 18" />
  <path d="M10 4 8.75 6.5 6 6" />
  <path d="m14 20 1.25-2.5L18 18" />
  <path d="m14 4 1.25 2.5L18 6" />
  <path d="m17 21-3-6h-4" />
  <path d="m17 3-3 6 1.5 3" />
  <path d="M2 12h6.5L10 9" />
  <path d="m20 10-1.5 2 1.5 2" />
  <path d="M22 12h-6.5L14 15" />
  <path d="m4 10 1.5 2L4 14" />
  <path d="m7 21 3-6-1.5-3" />
  <path d="m7 3 3 6h4" />
</svg>
`;const q=`
<svg
  class="lucide lucide-sun"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <circle cx="12" cy="12" r="4" />
  <path d="M12 2v2" />
  <path d="M12 20v2" />
  <path d="m4.93 4.93 1.41 1.41" />
  <path d="m17.66 17.66 1.41 1.41" />
  <path d="M2 12h2" />
  <path d="M20 12h2" />
  <path d="m6.34 17.66-1.41 1.41" />
  <path d="m19.07 4.93-1.41 1.41" />
</svg>
`;const _=`
<svg
  class="lucide lucide-utensils-crossed"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="m16 2-2.3 2.3a3 3 0 0 0 0 4.2l1.8 1.8a3 3 0 0 0 4.2 0L22 8" />
  <path d="M15 15 3.3 3.3a4.2 4.2 0 0 0 0 6l7.3 7.3c.7.7 2 .7 2.8 0L15 15Zm0 0 7 7" />
  <path d="m2.1 21.8 6.4-6.3" />
  <path d="m19 5-7 7" />
</svg>
`;const C=`
<svg
  class="lucide lucide-utensils"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2" />
  <path d="M7 2v20" />
  <path d="M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7" />
</svg>
`;const J=`
<svg
  class="lucide lucide-x"
  xmlns="http://www.w3.org/2000/svg"
  width="24"
  height="24"
  viewBox="0 0 24 24"
  fill="none"
  stroke="currentColor"
  stroke-width="2"
  stroke-linecap="round"
  stroke-linejoin="round"
>
  <path d="M18 6 6 18" />
  <path d="m6 6 12 12" />
</svg>
`,K={search:D,close:J,"arrow-down":A,"arrow-up":N,"arrow-left":P,"chevron-left":O,coffee:H,utensils:C,ice:U,leaf:z,glass:x,snow:Z,citrus:T,droplet:V,cup:x,sun:q,sandwich:y,burger:y,toast:y,pasta:R,fries:F,salad:W,plate:_,cake:E};function L(t){return K[t]??C}const lt=["matcha","taro","burger","ciabatta","mocktail","coffee","frappe"],pt=8,bt=["desktopImage","mobileImage","posterImage","ingredientImage"],ut=["image","detailImage","fullImage"],X=[["matcha-03","matcha","MATCHA","ماچای رز رو که بچشی، تازه می‌فهمی چرا سبز این‌قدر جدیه.","ماچا لاتهٔ سرد از بخش ماچای منوی رز.","سبزیِ آرامی که بعد از هر جرعه می‌ماند.","matcha"],["taro-01","taro","TARO","یاسیِ این لیوان فقط نصف غافلگیریه.","لاتهٔ یخی تارو از منوی نوشیدنی‌های رز.","یک سایهٔ یاسی در میان یخ و نور.","taro"],["burgers-11","burger","BURGER","لقمهٔ اول رو که بزنی، اسم «اسپشیال» خودش رو توضیح می‌ده.","برگر ویژه از بخش برگرهای کافه رستوران رز.","گرمای نان برشته، پیش از اولین لقمه.","burgers"],["ciabatta-08","ciabatta","CIABATTA","همون صدای اولِ نون محشره. بقیه‌اش رو باید بچشی.","ساندویچ ویژه از بخش چاپاتاهای رز.","یک لحظه مکث، میان تردی و گرما.","ciabatta"],["mocktails-02","mocktail","PINK LADY","پینک لیدی اول با رنگش سر صحبت رو باز می‌کنه، بعد نوبت جرعه‌ست.","ماکتل سرد پینک لیدی از منوی رز.","رنگی که لابه‌لای حباب‌ها می‌درخشد.","mocktails"],["hot-bar-06","coffee","LATTE","بذار فنجون چند دقیقه پیشت بمونه. لاتهٔ رز برای عجله نیست.","لاتهٔ گرم از بخش بار گرم رز.","یک برگ روشن، روی گرمای قهوه.","hot-bar"],["frappe-04","frappe","CARAMEL","کارامل رو تا آخرین جرعه دنبال کن. عجله‌ای نیست.","فراپهٔ کارامل از بخش نوشیدنی‌های یخی رز.","خطی از کهربا در دل یخ.","frappe"]];function Y(){return X.map(([t,a,s,r,e,d,i])=>({id:"special-"+a,itemId:t,theme:a,word:s,teaser:r,intro:e,poem:d,title:"",enabled:!0,imageStatus:"concept",desktopImage:"",mobileImage:"",posterImage:"",ingredientImage:"/assets/ingredients/"+i+".webp"}))}function wt(t){const a=new Map(t.categories.filter(({visible:s})=>s!==!1).flatMap(({items:s})=>s.filter(({availability:r,hidden:e})=>r==="available"&&!e).map(r=>[r.id,r])));return(t.slides??Y()).flatMap(s=>{const r=a.get(s.itemId);return s.enabled&&r?[{slide:s,item:r}]:[]})}function G(t,a,s={}){if(t==null)return{amount:null,unit:""};const r=a.confirmed&&!s.priceNeedsReview;return{amount:t*(r&&!s.rawPrice?a.multiplier:1),unit:r?a.unit:""}}const Q=JSON.parse('{"cold-bar-10":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-10-card-640.webp","width":440,"height":440,"bytes":10864},"detail":{"url":"/assets/products/cold-bar-10-detail.webp","width":615,"height":615,"bytes":32422},"master":{"url":"/assets/products/cold-bar-10-master.webp","width":615,"height":615,"bytes":324604}}},"tea-04":{"kind":"board","variants":{"card":{"url":"/assets/products/tea-04-card-640.webp","width":440,"height":440,"bytes":19632},"detail":{"url":"/assets/products/tea-04-detail.webp","width":615,"height":615,"bytes":53852},"master":{"url":"/assets/products/tea-04-master.webp","width":615,"height":615,"bytes":395550}}},"platters-08":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-08-card-640.webp","width":440,"height":440,"bytes":29980},"detail":{"url":"/assets/products/platters-08-detail.webp","width":615,"height":615,"bytes":83382},"master":{"url":"/assets/products/platters-08-master.webp","width":615,"height":615,"bytes":444866}}},"fries-08":{"kind":"board","variants":{"card":{"url":"/assets/products/fries-08-card-640.webp","width":440,"height":440,"bytes":15996},"detail":{"url":"/assets/products/fries-08-detail.webp","width":615,"height":615,"bytes":47436},"master":{"url":"/assets/products/fries-08-master.webp","width":615,"height":615,"bytes":372130}}},"burgers-01":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-01-card-640.webp","width":440,"height":440,"bytes":27090},"detail":{"url":"/assets/products/burgers-01-detail.webp","width":615,"height":615,"bytes":70350},"master":{"url":"/assets/products/burgers-01-master.webp","width":615,"height":615,"bytes":429296}}},"burgers-02":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-02-card-640.webp","width":440,"height":440,"bytes":32296},"detail":{"url":"/assets/products/burgers-02-detail.webp","width":615,"height":615,"bytes":81070},"master":{"url":"/assets/products/burgers-02-master.webp","width":615,"height":615,"bytes":455572}}},"ciabatta-01":{"kind":"board","variants":{"card":{"url":"/assets/products/ciabatta-01-card-640.webp","width":440,"height":440,"bytes":28752},"detail":{"url":"/assets/products/ciabatta-01-detail.webp","width":615,"height":615,"bytes":75074},"master":{"url":"/assets/products/ciabatta-01-master.webp","width":615,"height":615,"bytes":426044}}},"pasta-01":{"kind":"board","variants":{"card":{"url":"/assets/products/pasta-01-card-640.webp","width":440,"height":440,"bytes":19354},"detail":{"url":"/assets/products/pasta-01-detail.webp","width":615,"height":615,"bytes":53088},"master":{"url":"/assets/products/pasta-01-master.webp","width":615,"height":615,"bytes":385214}}},"cold-bar-04":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-04-card-640.webp","width":440,"height":440,"bytes":26472},"detail":{"url":"/assets/products/cold-bar-04-detail.webp","width":1024,"height":1024,"bytes":172030},"master":{"url":"/assets/products/cold-bar-04-master.webp","width":1024,"height":1024,"bytes":1100090}}},"hot-bar-01":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-01-card-640.webp","width":440,"height":440,"bytes":20368},"detail":{"url":"/assets/products/hot-bar-01-detail.webp","width":615,"height":615,"bytes":57868},"master":{"url":"/assets/products/hot-bar-01-master.webp","width":615,"height":615,"bytes":385334}}},"hot-bar-02":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-02-card-640.webp","width":440,"height":440,"bytes":10328},"detail":{"url":"/assets/products/hot-bar-02-detail.webp","width":615,"height":615,"bytes":29588},"master":{"url":"/assets/products/hot-bar-02-master.webp","width":615,"height":615,"bytes":315198}}},"hot-bar-03":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-03-card-640.webp","width":440,"height":440,"bytes":19892},"detail":{"url":"/assets/products/hot-bar-03-detail.webp","width":615,"height":615,"bytes":59836},"master":{"url":"/assets/products/hot-bar-03-master.webp","width":615,"height":615,"bytes":390752}}},"hot-bar-04":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-04-card-640.webp","width":440,"height":440,"bytes":19344},"detail":{"url":"/assets/products/hot-bar-04-detail.webp","width":615,"height":615,"bytes":52980},"master":{"url":"/assets/products/hot-bar-04-master.webp","width":615,"height":615,"bytes":379086}}},"hot-bar-05":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-05-card-640.webp","width":440,"height":440,"bytes":13988},"detail":{"url":"/assets/products/hot-bar-05-detail.webp","width":615,"height":615,"bytes":37688},"master":{"url":"/assets/products/hot-bar-05-master.webp","width":615,"height":615,"bytes":337054}}},"hot-bar-07":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-07-card-640.webp","width":440,"height":440,"bytes":10148},"detail":{"url":"/assets/products/hot-bar-07-detail.webp","width":615,"height":615,"bytes":28424},"master":{"url":"/assets/products/hot-bar-07-master.webp","width":615,"height":615,"bytes":314070}}},"hot-bar-08":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-08-card-640.webp","width":440,"height":440,"bytes":13566},"detail":{"url":"/assets/products/hot-bar-08-detail.webp","width":615,"height":615,"bytes":40158},"master":{"url":"/assets/products/hot-bar-08-master.webp","width":615,"height":615,"bytes":342792}}},"hot-bar-09":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-09-card-640.webp","width":440,"height":440,"bytes":11932},"detail":{"url":"/assets/products/hot-bar-09-detail.webp","width":615,"height":615,"bytes":31930},"master":{"url":"/assets/products/hot-bar-09-master.webp","width":615,"height":615,"bytes":329444}}},"hot-bar-10":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-10-card-640.webp","width":440,"height":440,"bytes":17890},"detail":{"url":"/assets/products/hot-bar-10-detail.webp","width":615,"height":615,"bytes":45554},"master":{"url":"/assets/products/hot-bar-10-master.webp","width":615,"height":615,"bytes":350768}}},"hot-bar-11":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-11-card-640.webp","width":440,"height":440,"bytes":17072},"detail":{"url":"/assets/products/hot-bar-11-detail.webp","width":615,"height":615,"bytes":45102},"master":{"url":"/assets/products/hot-bar-11-master.webp","width":615,"height":615,"bytes":354208}}},"hot-bar-12":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-12-card-640.webp","width":440,"height":440,"bytes":21284},"detail":{"url":"/assets/products/hot-bar-12-detail.webp","width":615,"height":615,"bytes":59106},"master":{"url":"/assets/products/hot-bar-12-master.webp","width":615,"height":615,"bytes":389166}}},"hot-bar-13":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-13-card-640.webp","width":440,"height":440,"bytes":18374},"detail":{"url":"/assets/products/hot-bar-13-detail.webp","width":615,"height":615,"bytes":47954},"master":{"url":"/assets/products/hot-bar-13-master.webp","width":615,"height":615,"bytes":350466}}},"hot-bar-14":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-14-card-640.webp","width":440,"height":440,"bytes":11406},"detail":{"url":"/assets/products/hot-bar-14-detail.webp","width":615,"height":615,"bytes":34284},"master":{"url":"/assets/products/hot-bar-14-master.webp","width":615,"height":615,"bytes":316744}}},"hot-bar-15":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-15-card-640.webp","width":440,"height":440,"bytes":10156},"detail":{"url":"/assets/products/hot-bar-15-detail.webp","width":615,"height":615,"bytes":33914},"master":{"url":"/assets/products/hot-bar-15-master.webp","width":615,"height":615,"bytes":325960}}},"hot-bar-16":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-16-card-640.webp","width":440,"height":440,"bytes":19992},"detail":{"url":"/assets/products/hot-bar-16-detail.webp","width":615,"height":615,"bytes":60168},"master":{"url":"/assets/products/hot-bar-16-master.webp","width":615,"height":615,"bytes":378932}}},"hot-bar-17":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-17-card-640.webp","width":440,"height":440,"bytes":13280},"detail":{"url":"/assets/products/hot-bar-17-detail.webp","width":615,"height":615,"bytes":41068},"master":{"url":"/assets/products/hot-bar-17-master.webp","width":615,"height":615,"bytes":344722}}},"cold-bar-01":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-01-card-640.webp","width":440,"height":440,"bytes":20508},"detail":{"url":"/assets/products/cold-bar-01-detail.webp","width":615,"height":615,"bytes":56136},"master":{"url":"/assets/products/cold-bar-01-master.webp","width":615,"height":615,"bytes":377580}}},"cold-bar-02":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-02-card-640.webp","width":440,"height":440,"bytes":15106},"detail":{"url":"/assets/products/cold-bar-02-detail.webp","width":615,"height":615,"bytes":43926},"master":{"url":"/assets/products/cold-bar-02-master.webp","width":615,"height":615,"bytes":350462}}},"cold-bar-03":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-03-card-640.webp","width":440,"height":440,"bytes":20364},"detail":{"url":"/assets/products/cold-bar-03-detail.webp","width":615,"height":615,"bytes":56406},"master":{"url":"/assets/products/cold-bar-03-master.webp","width":615,"height":615,"bytes":377884}}},"cold-bar-05":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-05-card-640.webp","width":440,"height":440,"bytes":12924},"detail":{"url":"/assets/products/cold-bar-05-detail.webp","width":615,"height":615,"bytes":35794},"master":{"url":"/assets/products/cold-bar-05-master.webp","width":615,"height":615,"bytes":320494}}},"cold-bar-06":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-06-card-640.webp","width":440,"height":440,"bytes":14974},"detail":{"url":"/assets/products/cold-bar-06-detail.webp","width":615,"height":615,"bytes":42232},"master":{"url":"/assets/products/cold-bar-06-master.webp","width":615,"height":615,"bytes":336666}}},"cold-bar-07":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-07-card-640.webp","width":440,"height":440,"bytes":11332},"detail":{"url":"/assets/products/cold-bar-07-detail.webp","width":615,"height":615,"bytes":32498},"master":{"url":"/assets/products/cold-bar-07-master.webp","width":615,"height":615,"bytes":311660}}},"cold-bar-08":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-08-card-640.webp","width":440,"height":440,"bytes":15866},"detail":{"url":"/assets/products/cold-bar-08-detail.webp","width":615,"height":615,"bytes":42910},"master":{"url":"/assets/products/cold-bar-08-master.webp","width":615,"height":615,"bytes":337950}}},"cold-bar-09":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-09-card-640.webp","width":440,"height":440,"bytes":12252},"detail":{"url":"/assets/products/cold-bar-09-detail.webp","width":615,"height":615,"bytes":32830},"master":{"url":"/assets/products/cold-bar-09-master.webp","width":615,"height":615,"bytes":321468}}},"cold-bar-11":{"kind":"board","variants":{"card":{"url":"/assets/products/cold-bar-11-card-640.webp","width":440,"height":440,"bytes":18410},"detail":{"url":"/assets/products/cold-bar-11-detail.webp","width":615,"height":615,"bytes":56852},"master":{"url":"/assets/products/cold-bar-11-master.webp","width":615,"height":615,"bytes":379216}}},"hot-bar-19":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-19-card-640.webp","width":440,"height":440,"bytes":11890},"detail":{"url":"/assets/products/hot-bar-19-detail.webp","width":615,"height":615,"bytes":33898},"master":{"url":"/assets/products/hot-bar-19-master.webp","width":615,"height":615,"bytes":328226}}},"matcha-01":{"kind":"board","variants":{"card":{"url":"/assets/products/matcha-01-card-640.webp","width":440,"height":440,"bytes":17658},"detail":{"url":"/assets/products/matcha-01-detail.webp","width":615,"height":615,"bytes":51648},"master":{"url":"/assets/products/matcha-01-master.webp","width":615,"height":615,"bytes":372038}}},"matcha-02":{"kind":"board","variants":{"card":{"url":"/assets/products/matcha-02-card-640.webp","width":440,"height":440,"bytes":12914},"detail":{"url":"/assets/products/matcha-02-detail.webp","width":615,"height":615,"bytes":39388},"master":{"url":"/assets/products/matcha-02-master.webp","width":615,"height":615,"bytes":350382}}},"matcha-04":{"kind":"board","variants":{"card":{"url":"/assets/products/matcha-04-card-640.webp","width":440,"height":440,"bytes":17012},"detail":{"url":"/assets/products/matcha-04-detail.webp","width":615,"height":615,"bytes":51254},"master":{"url":"/assets/products/matcha-04-master.webp","width":615,"height":615,"bytes":375104}}},"matcha-05":{"kind":"board","variants":{"card":{"url":"/assets/products/matcha-05-card-640.webp","width":440,"height":440,"bytes":14004},"detail":{"url":"/assets/products/matcha-05-detail.webp","width":615,"height":615,"bytes":41348},"master":{"url":"/assets/products/matcha-05-master.webp","width":615,"height":615,"bytes":352936}}},"matcha-06":{"kind":"board","variants":{"card":{"url":"/assets/products/matcha-06-card-640.webp","width":440,"height":440,"bytes":12652},"detail":{"url":"/assets/products/matcha-06-detail.webp","width":615,"height":615,"bytes":34528},"master":{"url":"/assets/products/matcha-06-master.webp","width":615,"height":615,"bytes":330644}}},"matcha-08":{"kind":"board","variants":{"card":{"url":"/assets/products/matcha-08-card-640.webp","width":440,"height":440,"bytes":11298},"detail":{"url":"/assets/products/matcha-08-detail.webp","width":615,"height":615,"bytes":31116},"master":{"url":"/assets/products/matcha-08-master.webp","width":615,"height":615,"bytes":311716}}},"taro-02":{"kind":"board","variants":{"card":{"url":"/assets/products/taro-02-card-640.webp","width":440,"height":440,"bytes":12026},"detail":{"url":"/assets/products/taro-02-detail.webp","width":615,"height":615,"bytes":37606},"master":{"url":"/assets/products/taro-02-master.webp","width":615,"height":615,"bytes":329806}}},"taro-06":{"kind":"board","variants":{"card":{"url":"/assets/products/taro-06-card-640.webp","width":440,"height":440,"bytes":8934},"detail":{"url":"/assets/products/taro-06-detail.webp","width":615,"height":615,"bytes":24812},"master":{"url":"/assets/products/taro-06-master.webp","width":615,"height":615,"bytes":293050}}},"taro-07":{"kind":"board","variants":{"card":{"url":"/assets/products/taro-07-card-640.webp","width":440,"height":440,"bytes":16546},"detail":{"url":"/assets/products/taro-07-detail.webp","width":615,"height":615,"bytes":46706},"master":{"url":"/assets/products/taro-07-master.webp","width":615,"height":615,"bytes":358954}}},"taro-08":{"kind":"board","variants":{"card":{"url":"/assets/products/taro-08-card-640.webp","width":440,"height":440,"bytes":12566},"detail":{"url":"/assets/products/taro-08-detail.webp","width":615,"height":615,"bytes":43216},"master":{"url":"/assets/products/taro-08-master.webp","width":615,"height":615,"bytes":354434}}},"tea-01":{"kind":"board","variants":{"card":{"url":"/assets/products/tea-01-card-640.webp","width":440,"height":440,"bytes":19844},"detail":{"url":"/assets/products/tea-01-detail.webp","width":615,"height":615,"bytes":52298},"master":{"url":"/assets/products/tea-01-master.webp","width":615,"height":615,"bytes":375558}}},"hot-bar-20":{"kind":"board","variants":{"card":{"url":"/assets/products/hot-bar-20-card-640.webp","width":440,"height":440,"bytes":13490},"detail":{"url":"/assets/products/hot-bar-20-detail.webp","width":615,"height":615,"bytes":41768},"master":{"url":"/assets/products/hot-bar-20-master.webp","width":615,"height":615,"bytes":354932}}},"milkshakes-02":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-02-card-640.webp","width":440,"height":440,"bytes":14858},"detail":{"url":"/assets/products/milkshakes-02-detail.webp","width":615,"height":615,"bytes":39858},"master":{"url":"/assets/products/milkshakes-02-master.webp","width":615,"height":615,"bytes":334794}}},"milkshakes-03":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-03-card-640.webp","width":440,"height":440,"bytes":11690},"detail":{"url":"/assets/products/milkshakes-03-detail.webp","width":615,"height":615,"bytes":33330},"master":{"url":"/assets/products/milkshakes-03-master.webp","width":615,"height":615,"bytes":326152}}},"milkshakes-04":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-04-card-640.webp","width":440,"height":440,"bytes":11530},"detail":{"url":"/assets/products/milkshakes-04-detail.webp","width":615,"height":615,"bytes":32466},"master":{"url":"/assets/products/milkshakes-04-master.webp","width":615,"height":615,"bytes":322836}}},"milkshakes-05":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-05-card-640.webp","width":440,"height":440,"bytes":13966},"detail":{"url":"/assets/products/milkshakes-05-detail.webp","width":615,"height":615,"bytes":36848},"master":{"url":"/assets/products/milkshakes-05-master.webp","width":615,"height":615,"bytes":332376}}},"milkshakes-06":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-06-card-640.webp","width":440,"height":440,"bytes":15276},"detail":{"url":"/assets/products/milkshakes-06-detail.webp","width":615,"height":615,"bytes":39674},"master":{"url":"/assets/products/milkshakes-06-master.webp","width":615,"height":615,"bytes":343382}}},"milkshakes-07":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-07-card-640.webp","width":440,"height":440,"bytes":12734},"detail":{"url":"/assets/products/milkshakes-07-detail.webp","width":615,"height":615,"bytes":33442},"master":{"url":"/assets/products/milkshakes-07-master.webp","width":615,"height":615,"bytes":329454}}},"milkshakes-08":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-08-card-640.webp","width":440,"height":440,"bytes":17774},"detail":{"url":"/assets/products/milkshakes-08-detail.webp","width":615,"height":615,"bytes":48386},"master":{"url":"/assets/products/milkshakes-08-master.webp","width":615,"height":615,"bytes":361640}}},"milkshakes-09":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-09-card-640.webp","width":440,"height":440,"bytes":13340},"detail":{"url":"/assets/products/milkshakes-09-detail.webp","width":615,"height":615,"bytes":35242},"master":{"url":"/assets/products/milkshakes-09-master.webp","width":615,"height":615,"bytes":331092}}},"milkshakes-10":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-10-card-640.webp","width":440,"height":440,"bytes":14952},"detail":{"url":"/assets/products/milkshakes-10-detail.webp","width":615,"height":615,"bytes":39976},"master":{"url":"/assets/products/milkshakes-10-master.webp","width":615,"height":615,"bytes":329742}}},"milkshakes-11":{"kind":"board","variants":{"card":{"url":"/assets/products/milkshakes-11-card-640.webp","width":440,"height":440,"bytes":17304},"detail":{"url":"/assets/products/milkshakes-11-detail.webp","width":615,"height":615,"bytes":45756},"master":{"url":"/assets/products/milkshakes-11-master.webp","width":615,"height":615,"bytes":341152}}},"frappe-01":{"kind":"board","variants":{"card":{"url":"/assets/products/frappe-01-card-640.webp","width":440,"height":440,"bytes":15478},"detail":{"url":"/assets/products/frappe-01-detail.webp","width":615,"height":615,"bytes":44370},"master":{"url":"/assets/products/frappe-01-master.webp","width":615,"height":615,"bytes":339958}}},"frappe-02":{"kind":"board","variants":{"card":{"url":"/assets/products/frappe-02-card-640.webp","width":440,"height":440,"bytes":15370},"detail":{"url":"/assets/products/frappe-02-detail.webp","width":615,"height":615,"bytes":41304},"master":{"url":"/assets/products/frappe-02-master.webp","width":615,"height":615,"bytes":333648}}},"frappe-03":{"kind":"board","variants":{"card":{"url":"/assets/products/frappe-03-card-640.webp","width":440,"height":440,"bytes":18652},"detail":{"url":"/assets/products/frappe-03-detail.webp","width":615,"height":615,"bytes":52176},"master":{"url":"/assets/products/frappe-03-master.webp","width":615,"height":615,"bytes":366970}}},"frappe-05":{"kind":"board","variants":{"card":{"url":"/assets/products/frappe-05-card-640.webp","width":440,"height":440,"bytes":18358},"detail":{"url":"/assets/products/frappe-05-detail.webp","width":615,"height":615,"bytes":50404},"master":{"url":"/assets/products/frappe-05-master.webp","width":615,"height":615,"bytes":354028}}},"frappe-06":{"kind":"board","variants":{"card":{"url":"/assets/products/frappe-06-card-640.webp","width":440,"height":440,"bytes":23860},"detail":{"url":"/assets/products/frappe-06-detail.webp","width":615,"height":615,"bytes":64800},"master":{"url":"/assets/products/frappe-06-master.webp","width":615,"height":615,"bytes":390810}}},"frappe-07":{"kind":"board","variants":{"card":{"url":"/assets/products/frappe-07-card-640.webp","width":440,"height":440,"bytes":9490},"detail":{"url":"/assets/products/frappe-07-detail.webp","width":615,"height":615,"bytes":29508},"master":{"url":"/assets/products/frappe-07-master.webp","width":615,"height":615,"bytes":319352}}},"mocktails-01":{"kind":"board","variants":{"card":{"url":"/assets/products/mocktails-01-card-640.webp","width":440,"height":440,"bytes":19938},"detail":{"url":"/assets/products/mocktails-01-detail.webp","width":615,"height":615,"bytes":53630},"master":{"url":"/assets/products/mocktails-01-master.webp","width":615,"height":615,"bytes":371832}}},"mocktails-03":{"kind":"board","variants":{"card":{"url":"/assets/products/mocktails-03-card-640.webp","width":440,"height":440,"bytes":10302},"detail":{"url":"/assets/products/mocktails-03-detail.webp","width":615,"height":615,"bytes":30338},"master":{"url":"/assets/products/mocktails-03-master.webp","width":615,"height":615,"bytes":316032}}},"mocktails-04":{"kind":"board","variants":{"card":{"url":"/assets/products/mocktails-04-card-640.webp","width":440,"height":440,"bytes":15062},"detail":{"url":"/assets/products/mocktails-04-detail.webp","width":615,"height":615,"bytes":44682},"master":{"url":"/assets/products/mocktails-04-master.webp","width":615,"height":615,"bytes":349122}}},"mocktails-05":{"kind":"board","variants":{"card":{"url":"/assets/products/mocktails-05-card-640.webp","width":440,"height":440,"bytes":13540},"detail":{"url":"/assets/products/mocktails-05-detail.webp","width":615,"height":615,"bytes":36556},"master":{"url":"/assets/products/mocktails-05-master.webp","width":615,"height":615,"bytes":331576}}},"mocktails-06":{"kind":"board","variants":{"card":{"url":"/assets/products/mocktails-06-card-640.webp","width":440,"height":440,"bytes":19236},"detail":{"url":"/assets/products/mocktails-06-detail.webp","width":615,"height":615,"bytes":53890},"master":{"url":"/assets/products/mocktails-06-master.webp","width":615,"height":615,"bytes":381458}}},"mocktails-07":{"kind":"board","variants":{"card":{"url":"/assets/products/mocktails-07-card-640.webp","width":440,"height":440,"bytes":18758},"detail":{"url":"/assets/products/mocktails-07-detail.webp","width":615,"height":615,"bytes":52142},"master":{"url":"/assets/products/mocktails-07-master.webp","width":615,"height":615,"bytes":365186}}},"mocktails-08":{"kind":"board","variants":{"card":{"url":"/assets/products/mocktails-08-card-640.webp","width":440,"height":440,"bytes":19664},"detail":{"url":"/assets/products/mocktails-08-detail.webp","width":615,"height":615,"bytes":54434},"master":{"url":"/assets/products/mocktails-08-master.webp","width":615,"height":615,"bytes":376106}}},"frappe-08":{"kind":"board","variants":{"card":{"url":"/assets/products/frappe-08-card-640.webp","width":440,"height":440,"bytes":16198},"detail":{"url":"/assets/products/frappe-08-detail.webp","width":615,"height":615,"bytes":47496},"master":{"url":"/assets/products/frappe-08-master.webp","width":615,"height":615,"bytes":355672}}},"tea-02":{"kind":"board","variants":{"card":{"url":"/assets/products/tea-02-card-640.webp","width":440,"height":440,"bytes":14486},"detail":{"url":"/assets/products/tea-02-detail.webp","width":615,"height":615,"bytes":44354},"master":{"url":"/assets/products/tea-02-master.webp","width":615,"height":615,"bytes":369428}}},"tea-03":{"kind":"board","variants":{"card":{"url":"/assets/products/tea-03-card-640.webp","width":440,"height":440,"bytes":16608},"detail":{"url":"/assets/products/tea-03-detail.webp","width":615,"height":615,"bytes":48230},"master":{"url":"/assets/products/tea-03-master.webp","width":615,"height":615,"bytes":364652}}},"tea-05":{"kind":"board","variants":{"card":{"url":"/assets/products/tea-05-card-640.webp","width":440,"height":440,"bytes":24528},"detail":{"url":"/assets/products/tea-05-detail.webp","width":615,"height":615,"bytes":64148},"master":{"url":"/assets/products/tea-05-master.webp","width":615,"height":615,"bytes":412338}}},"tea-06":{"kind":"board","variants":{"card":{"url":"/assets/products/tea-06-card-640.webp","width":440,"height":440,"bytes":17550},"detail":{"url":"/assets/products/tea-06-detail.webp","width":615,"height":615,"bytes":48876},"master":{"url":"/assets/products/tea-06-master.webp","width":615,"height":615,"bytes":372022}}},"tea-07":{"kind":"board","variants":{"card":{"url":"/assets/products/tea-07-card-640.webp","width":440,"height":440,"bytes":20842},"detail":{"url":"/assets/products/tea-07-detail.webp","width":615,"height":615,"bytes":58360},"master":{"url":"/assets/products/tea-07-master.webp","width":615,"height":615,"bytes":393906}}},"breakfast-01":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-01-card-640.webp","width":440,"height":440,"bytes":25838},"detail":{"url":"/assets/products/breakfast-01-detail.webp","width":615,"height":615,"bytes":67882},"master":{"url":"/assets/products/breakfast-01-master.webp","width":615,"height":615,"bytes":424970}}},"breakfast-02":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-02-card-640.webp","width":440,"height":440,"bytes":29242},"detail":{"url":"/assets/products/breakfast-02-detail.webp","width":615,"height":615,"bytes":78128},"master":{"url":"/assets/products/breakfast-02-master.webp","width":615,"height":615,"bytes":448822}}},"breakfast-03":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-03-card-640.webp","width":440,"height":440,"bytes":32444},"detail":{"url":"/assets/products/breakfast-03-detail.webp","width":615,"height":615,"bytes":86158},"master":{"url":"/assets/products/breakfast-03-master.webp","width":615,"height":615,"bytes":471884}}},"breakfast-04":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-04-card-640.webp","width":440,"height":440,"bytes":23014},"detail":{"url":"/assets/products/breakfast-04-detail.webp","width":615,"height":615,"bytes":64114},"master":{"url":"/assets/products/breakfast-04-master.webp","width":615,"height":615,"bytes":412530}}},"breakfast-06":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-06-card-640.webp","width":440,"height":440,"bytes":35048},"detail":{"url":"/assets/products/breakfast-06-detail.webp","width":615,"height":615,"bytes":92404},"master":{"url":"/assets/products/breakfast-06-master.webp","width":615,"height":615,"bytes":482790}}},"breakfast-07":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-07-card-640.webp","width":440,"height":440,"bytes":27286},"detail":{"url":"/assets/products/breakfast-07-detail.webp","width":615,"height":615,"bytes":73456},"master":{"url":"/assets/products/breakfast-07-master.webp","width":615,"height":615,"bytes":428316}}},"breakfast-08":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-08-card-640.webp","width":440,"height":440,"bytes":35468},"detail":{"url":"/assets/products/breakfast-08-detail.webp","width":615,"height":615,"bytes":92688},"master":{"url":"/assets/products/breakfast-08-master.webp","width":615,"height":615,"bytes":475782}}},"breakfast-09":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-09-card-640.webp","width":440,"height":440,"bytes":29426},"detail":{"url":"/assets/products/breakfast-09-detail.webp","width":615,"height":615,"bytes":80322},"master":{"url":"/assets/products/breakfast-09-master.webp","width":615,"height":615,"bytes":448084}}},"breakfast-10":{"kind":"board","variants":{"card":{"url":"/assets/products/breakfast-10-card-640.webp","width":440,"height":440,"bytes":22258},"detail":{"url":"/assets/products/breakfast-10-detail.webp","width":615,"height":615,"bytes":60856},"master":{"url":"/assets/products/breakfast-10-master.webp","width":615,"height":615,"bytes":399440}}},"snacks-04":{"kind":"board","variants":{"card":{"url":"/assets/products/snacks-04-card-640.webp","width":440,"height":440,"bytes":35578},"detail":{"url":"/assets/products/snacks-04-detail.webp","width":615,"height":615,"bytes":92870},"master":{"url":"/assets/products/snacks-04-master.webp","width":615,"height":615,"bytes":481992}}},"ciabatta-02":{"kind":"board","variants":{"card":{"url":"/assets/products/ciabatta-02-card-640.webp","width":440,"height":440,"bytes":27236},"detail":{"url":"/assets/products/ciabatta-02-detail.webp","width":615,"height":615,"bytes":71922},"master":{"url":"/assets/products/ciabatta-02-master.webp","width":615,"height":615,"bytes":422312}}},"ciabatta-03":{"kind":"board","variants":{"card":{"url":"/assets/products/ciabatta-03-card-640.webp","width":440,"height":440,"bytes":29720},"detail":{"url":"/assets/products/ciabatta-03-detail.webp","width":615,"height":615,"bytes":76714},"master":{"url":"/assets/products/ciabatta-03-master.webp","width":615,"height":615,"bytes":431806}}},"ciabatta-04":{"kind":"board","variants":{"card":{"url":"/assets/products/ciabatta-04-card-640.webp","width":440,"height":440,"bytes":25410},"detail":{"url":"/assets/products/ciabatta-04-detail.webp","width":615,"height":615,"bytes":66902},"master":{"url":"/assets/products/ciabatta-04-master.webp","width":615,"height":615,"bytes":401116}}},"ciabatta-05":{"kind":"board","variants":{"card":{"url":"/assets/products/ciabatta-05-card-640.webp","width":440,"height":440,"bytes":31218},"detail":{"url":"/assets/products/ciabatta-05-detail.webp","width":615,"height":615,"bytes":81352},"master":{"url":"/assets/products/ciabatta-05-master.webp","width":615,"height":615,"bytes":437406}}},"ciabatta-06":{"kind":"board","variants":{"card":{"url":"/assets/products/ciabatta-06-card-640.webp","width":440,"height":440,"bytes":29588},"detail":{"url":"/assets/products/ciabatta-06-detail.webp","width":615,"height":615,"bytes":78546},"master":{"url":"/assets/products/ciabatta-06-master.webp","width":615,"height":615,"bytes":432146}}},"ciabatta-07":{"kind":"board","variants":{"card":{"url":"/assets/products/ciabatta-07-card-640.webp","width":440,"height":440,"bytes":28258},"detail":{"url":"/assets/products/ciabatta-07-detail.webp","width":615,"height":615,"bytes":76324},"master":{"url":"/assets/products/ciabatta-07-master.webp","width":615,"height":615,"bytes":424928}}},"snacks-01":{"kind":"board","variants":{"card":{"url":"/assets/products/snacks-01-card-640.webp","width":440,"height":440,"bytes":23366},"detail":{"url":"/assets/products/snacks-01-detail.webp","width":615,"height":615,"bytes":61450},"master":{"url":"/assets/products/snacks-01-master.webp","width":615,"height":615,"bytes":389058}}},"burgers-03":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-03-card-640.webp","width":440,"height":440,"bytes":29414},"detail":{"url":"/assets/products/burgers-03-detail.webp","width":615,"height":615,"bytes":78274},"master":{"url":"/assets/products/burgers-03-master.webp","width":615,"height":615,"bytes":445016}}},"burgers-04":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-04-card-640.webp","width":440,"height":440,"bytes":30704},"detail":{"url":"/assets/products/burgers-04-detail.webp","width":615,"height":615,"bytes":80440},"master":{"url":"/assets/products/burgers-04-master.webp","width":615,"height":615,"bytes":453448}}},"burgers-05":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-05-card-640.webp","width":440,"height":440,"bytes":32862},"detail":{"url":"/assets/products/burgers-05-detail.webp","width":615,"height":615,"bytes":83858},"master":{"url":"/assets/products/burgers-05-master.webp","width":615,"height":615,"bytes":460902}}},"burgers-06":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-06-card-640.webp","width":440,"height":440,"bytes":29270},"detail":{"url":"/assets/products/burgers-06-detail.webp","width":615,"height":615,"bytes":78276},"master":{"url":"/assets/products/burgers-06-master.webp","width":615,"height":615,"bytes":450996}}},"burgers-07":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-07-card-640.webp","width":440,"height":440,"bytes":29948},"detail":{"url":"/assets/products/burgers-07-detail.webp","width":615,"height":615,"bytes":79208},"master":{"url":"/assets/products/burgers-07-master.webp","width":615,"height":615,"bytes":446104}}},"burgers-09":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-09-card-640.webp","width":440,"height":440,"bytes":30818},"detail":{"url":"/assets/products/burgers-09-detail.webp","width":615,"height":615,"bytes":80178},"master":{"url":"/assets/products/burgers-09-master.webp","width":615,"height":615,"bytes":456520}}},"burgers-10":{"kind":"board","variants":{"card":{"url":"/assets/products/burgers-10-card-640.webp","width":440,"height":440,"bytes":29670},"detail":{"url":"/assets/products/burgers-10-detail.webp","width":615,"height":615,"bytes":77070},"master":{"url":"/assets/products/burgers-10-master.webp","width":615,"height":615,"bytes":452982}}},"snacks-02":{"kind":"board","variants":{"card":{"url":"/assets/products/snacks-02-card-640.webp","width":440,"height":440,"bytes":26076},"detail":{"url":"/assets/products/snacks-02-detail.webp","width":615,"height":615,"bytes":67744},"master":{"url":"/assets/products/snacks-02-master.webp","width":615,"height":615,"bytes":420096}}},"snacks-03":{"kind":"board","variants":{"card":{"url":"/assets/products/snacks-03-card-640.webp","width":440,"height":440,"bytes":23124},"detail":{"url":"/assets/products/snacks-03-detail.webp","width":615,"height":615,"bytes":59936},"master":{"url":"/assets/products/snacks-03-master.webp","width":615,"height":615,"bytes":405108}}},"snacks-05":{"kind":"board","variants":{"card":{"url":"/assets/products/snacks-05-card-640.webp","width":440,"height":440,"bytes":23038},"detail":{"url":"/assets/products/snacks-05-detail.webp","width":615,"height":615,"bytes":61018},"master":{"url":"/assets/products/snacks-05-master.webp","width":615,"height":615,"bytes":404550}}},"pasta-02":{"kind":"board","variants":{"card":{"url":"/assets/products/pasta-02-card-640.webp","width":440,"height":440,"bytes":18892},"detail":{"url":"/assets/products/pasta-02-detail.webp","width":615,"height":615,"bytes":51142},"master":{"url":"/assets/products/pasta-02-master.webp","width":615,"height":615,"bytes":374764}}},"pasta-03":{"kind":"board","variants":{"card":{"url":"/assets/products/pasta-03-card-640.webp","width":440,"height":440,"bytes":19608},"detail":{"url":"/assets/products/pasta-03-detail.webp","width":615,"height":615,"bytes":52514},"master":{"url":"/assets/products/pasta-03-master.webp","width":615,"height":615,"bytes":388930}}},"pasta-04":{"kind":"board","variants":{"card":{"url":"/assets/products/pasta-04-card-640.webp","width":440,"height":440,"bytes":22824},"detail":{"url":"/assets/products/pasta-04-detail.webp","width":615,"height":615,"bytes":59594},"master":{"url":"/assets/products/pasta-04-master.webp","width":615,"height":615,"bytes":400702}}},"pasta-05":{"kind":"board","variants":{"card":{"url":"/assets/products/pasta-05-card-640.webp","width":440,"height":440,"bytes":22762},"detail":{"url":"/assets/products/pasta-05-detail.webp","width":615,"height":615,"bytes":61894},"master":{"url":"/assets/products/pasta-05-master.webp","width":615,"height":615,"bytes":416924}}},"fries-01":{"kind":"board","variants":{"card":{"url":"/assets/products/fries-01-card-640.webp","width":440,"height":440,"bytes":13394},"detail":{"url":"/assets/products/fries-01-detail.webp","width":615,"height":615,"bytes":38714},"master":{"url":"/assets/products/fries-01-master.webp","width":615,"height":615,"bytes":353158}}},"fries-02":{"kind":"board","variants":{"card":{"url":"/assets/products/fries-02-card-640.webp","width":440,"height":440,"bytes":21222},"detail":{"url":"/assets/products/fries-02-detail.webp","width":615,"height":615,"bytes":59266},"master":{"url":"/assets/products/fries-02-master.webp","width":615,"height":615,"bytes":408220}}},"fries-03":{"kind":"board","variants":{"card":{"url":"/assets/products/fries-03-card-640.webp","width":440,"height":440,"bytes":19088},"detail":{"url":"/assets/products/fries-03-detail.webp","width":615,"height":615,"bytes":53800},"master":{"url":"/assets/products/fries-03-master.webp","width":615,"height":615,"bytes":394180}}},"fries-05":{"kind":"board","variants":{"card":{"url":"/assets/products/fries-05-card-640.webp","width":440,"height":440,"bytes":26410},"detail":{"url":"/assets/products/fries-05-detail.webp","width":615,"height":615,"bytes":68820},"master":{"url":"/assets/products/fries-05-master.webp","width":615,"height":615,"bytes":423546}}},"fries-06":{"kind":"board","variants":{"card":{"url":"/assets/products/fries-06-card-640.webp","width":440,"height":440,"bytes":26804},"detail":{"url":"/assets/products/fries-06-detail.webp","width":615,"height":615,"bytes":71296},"master":{"url":"/assets/products/fries-06-master.webp","width":615,"height":615,"bytes":435126}}},"fries-07":{"kind":"board","variants":{"card":{"url":"/assets/products/fries-07-card-640.webp","width":440,"height":440,"bytes":20258},"detail":{"url":"/assets/products/fries-07-detail.webp","width":615,"height":615,"bytes":54024},"master":{"url":"/assets/products/fries-07-master.webp","width":615,"height":615,"bytes":398830}}},"salads-01":{"kind":"board","variants":{"card":{"url":"/assets/products/salads-01-card-640.webp","width":440,"height":440,"bytes":22222},"detail":{"url":"/assets/products/salads-01-detail.webp","width":615,"height":615,"bytes":58310},"master":{"url":"/assets/products/salads-01-master.webp","width":615,"height":615,"bytes":402340}}},"salads-02":{"kind":"board","variants":{"card":{"url":"/assets/products/salads-02-card-640.webp","width":440,"height":440,"bytes":25574},"detail":{"url":"/assets/products/salads-02-detail.webp","width":615,"height":615,"bytes":62936},"master":{"url":"/assets/products/salads-02-master.webp","width":615,"height":615,"bytes":416778}}},"salads-03":{"kind":"board","variants":{"card":{"url":"/assets/products/salads-03-card-640.webp","width":440,"height":440,"bytes":31346},"detail":{"url":"/assets/products/salads-03-detail.webp","width":615,"height":615,"bytes":79596},"master":{"url":"/assets/products/salads-03-master.webp","width":615,"height":615,"bytes":456176}}},"platters-01":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-01-card-640.webp","width":440,"height":440,"bytes":21330},"detail":{"url":"/assets/products/platters-01-detail.webp","width":615,"height":615,"bytes":60496},"master":{"url":"/assets/products/platters-01-master.webp","width":615,"height":615,"bytes":403168}}},"platters-02":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-02-card-640.webp","width":440,"height":440,"bytes":31186},"detail":{"url":"/assets/products/platters-02-detail.webp","width":615,"height":615,"bytes":83344},"master":{"url":"/assets/products/platters-02-master.webp","width":615,"height":615,"bytes":450044}}},"platters-03":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-03-card-640.webp","width":440,"height":440,"bytes":31074},"detail":{"url":"/assets/products/platters-03-detail.webp","width":615,"height":615,"bytes":82516},"master":{"url":"/assets/products/platters-03-master.webp","width":615,"height":615,"bytes":449294}}},"platters-07":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-07-card-640.webp","width":440,"height":440,"bytes":23146},"detail":{"url":"/assets/products/platters-07-detail.webp","width":615,"height":615,"bytes":68720},"master":{"url":"/assets/products/platters-07-master.webp","width":615,"height":615,"bytes":416336}}},"platters-04":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-04-card-640.webp","width":440,"height":440,"bytes":19762},"detail":{"url":"/assets/products/platters-04-detail.webp","width":621,"height":621,"bytes":54634},"master":{"url":"/assets/products/platters-04-master.webp","width":621,"height":621,"bytes":400928}}},"platters-05":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-05-card-640.webp","width":440,"height":440,"bytes":20148},"detail":{"url":"/assets/products/platters-05-detail.webp","width":621,"height":621,"bytes":55388},"master":{"url":"/assets/products/platters-05-master.webp","width":621,"height":621,"bytes":389826}}},"platters-06":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-06-card-640.webp","width":440,"height":440,"bytes":24804},"detail":{"url":"/assets/products/platters-06-detail.webp","width":621,"height":621,"bytes":64908},"master":{"url":"/assets/products/platters-06-master.webp","width":621,"height":621,"bytes":427242}}},"platters-09":{"kind":"board","variants":{"card":{"url":"/assets/products/platters-09-card-640.webp","width":440,"height":440,"bytes":24486},"detail":{"url":"/assets/products/platters-09-detail.webp","width":621,"height":621,"bytes":68656},"master":{"url":"/assets/products/platters-09-master.webp","width":621,"height":621,"bytes":429008}}},"pasta-06":{"kind":"board","variants":{"card":{"url":"/assets/products/pasta-06-card-640.webp","width":440,"height":440,"bytes":15750},"detail":{"url":"/assets/products/pasta-06-detail.webp","width":615,"height":615,"bytes":45216},"master":{"url":"/assets/products/pasta-06-master.webp","width":615,"height":615,"bytes":365698}}},"matcha-03":{"kind":"hero","variants":{"card":{"url":"/assets/products/matcha-03-card-640.webp","width":317,"height":640,"bytes":47246},"detail":{"url":"/assets/products/matcha-03-detail.webp","width":622,"height":1254,"bytes":197340},"master":{"url":"/assets/products/matcha-03-master.webp","width":622,"height":1254,"bytes":765472},"hero":[{"url":"/assets/products/matcha-03-hero-640.webp","width":317,"height":640,"bytes":50006},{"url":"/assets/products/matcha-03-hero-1040.webp","width":516,"height":1040,"bytes":126892},{"url":"/assets/products/matcha-03-hero-1600.webp","width":622,"height":1254,"bytes":179946}]}},"taro-01":{"kind":"hero","variants":{"card":{"url":"/assets/products/taro-01-card-640.webp","width":336,"height":640,"bytes":52790},"detail":{"url":"/assets/products/taro-01-detail.webp","width":649,"height":1238,"bytes":212882},"master":{"url":"/assets/products/taro-01-master.webp","width":649,"height":1238,"bytes":758366},"hero":[{"url":"/assets/products/taro-01-hero-640.webp","width":336,"height":640,"bytes":55312},{"url":"/assets/products/taro-01-hero-1040.webp","width":545,"height":1040,"bytes":141262},{"url":"/assets/products/taro-01-hero-1600.webp","width":649,"height":1238,"bytes":196482}]}},"burgers-11":{"kind":"hero","variants":{"card":{"url":"/assets/products/burgers-11-card-640.webp","width":640,"height":600,"bytes":122712},"detail":{"url":"/assets/products/burgers-11-detail.webp","width":1254,"height":1175,"bytes":528046},"master":{"url":"/assets/products/burgers-11-master.webp","width":1254,"height":1175,"bytes":1778246},"hero":[{"url":"/assets/products/burgers-11-hero-640.webp","width":640,"height":600,"bytes":129508},{"url":"/assets/products/burgers-11-hero-1040.webp","width":1040,"height":974,"bytes":340806},{"url":"/assets/products/burgers-11-hero-1600.webp","width":1254,"height":1175,"bytes":493536}]}},"ciabatta-08":{"kind":"hero","variants":{"card":{"url":"/assets/products/ciabatta-08-card-640.webp","width":640,"height":510,"bytes":98706},"detail":{"url":"/assets/products/ciabatta-08-detail.webp","width":1254,"height":1000,"bytes":416858},"master":{"url":"/assets/products/ciabatta-08-master.webp","width":1254,"height":1000,"bytes":1331902},"hero":[{"url":"/assets/products/ciabatta-08-hero-640.webp","width":640,"height":510,"bytes":103780},{"url":"/assets/products/ciabatta-08-hero-1040.webp","width":1040,"height":829,"bytes":273970},{"url":"/assets/products/ciabatta-08-hero-1600.webp","width":1254,"height":1000,"bytes":391450}]}},"mocktails-02":{"kind":"hero","variants":{"card":{"url":"/assets/products/mocktails-02-card-640.webp","width":320,"height":640,"bytes":64102},"detail":{"url":"/assets/products/mocktails-02-detail.webp","width":620,"height":1239,"bytes":269978},"master":{"url":"/assets/products/mocktails-02-master.webp","width":620,"height":1239,"bytes":867020},"hero":[{"url":"/assets/products/mocktails-02-hero-640.webp","width":320,"height":640,"bytes":67174},{"url":"/assets/products/mocktails-02-hero-1040.webp","width":520,"height":1040,"bytes":178816},{"url":"/assets/products/mocktails-02-hero-1600.webp","width":620,"height":1239,"bytes":253920}]}},"hot-bar-06":{"kind":"hero","variants":{"card":{"url":"/assets/products/hot-bar-06-card-640.webp","width":640,"height":552,"bytes":72594},"detail":{"url":"/assets/products/hot-bar-06-detail.webp","width":1129,"height":973,"bytes":267392},"master":{"url":"/assets/products/hot-bar-06-master.webp","width":1129,"height":973,"bytes":1008830},"hero":[{"url":"/assets/products/hot-bar-06-hero-640.webp","width":640,"height":552,"bytes":76618},{"url":"/assets/products/hot-bar-06-hero-1040.webp","width":1040,"height":896,"bytes":198672},{"url":"/assets/products/hot-bar-06-hero-1600.webp","width":1129,"height":973,"bytes":241902}]}},"frappe-04":{"kind":"hero","variants":{"card":{"url":"/assets/products/frappe-04-card-640.webp","width":423,"height":640,"bytes":65974},"detail":{"url":"/assets/products/frappe-04-detail.webp","width":829,"height":1254,"bytes":266400},"master":{"url":"/assets/products/frappe-04-master.webp","width":829,"height":1254,"bytes":892504},"hero":[{"url":"/assets/products/frappe-04-hero-640.webp","width":423,"height":640,"bytes":69396},{"url":"/assets/products/frappe-04-hero-1040.webp","width":688,"height":1040,"bytes":174110},{"url":"/assets/products/frappe-04-hero-1600.webp","width":829,"height":1254,"bytes":244750}]}}}'),tt={products:Q},st={"cakes-cookie":{kind:"board",variants:{thumbnail:{url:"/assets/products/cakes-cookie-thumb.webp",width:240,height:180,bytes:4904},card:{url:"/assets/products/cakes-cookie.webp",width:480,height:360,bytes:21148},retina:{url:"/assets/products/cakes-cookie-retina.webp",width:960,height:720,bytes:84932},detail:{url:"/assets/products/cakes-cookie-detail.webp",width:1400,height:1050,bytes:211914},master:{url:"/assets/products/cakes-cookie-full.webp",width:1448,height:1086,bytes:426718}}},"cakes-red-velvet":{kind:"board",variants:{thumbnail:{url:"/assets/products/cakes-red-velvet-thumb.webp",width:240,height:180,bytes:5028},card:{url:"/assets/products/cakes-red-velvet.webp",width:480,height:360,bytes:22044},retina:{url:"/assets/products/cakes-red-velvet-retina.webp",width:960,height:720,bytes:83730},detail:{url:"/assets/products/cakes-red-velvet-detail.webp",width:1400,height:1050,bytes:200114},master:{url:"/assets/products/cakes-red-velvet-full.webp",width:1448,height:1086,bytes:425806}}},"cakes-tiramisu":{kind:"board",variants:{thumbnail:{url:"/assets/products/cakes-tiramisu-thumb.webp",width:240,height:180,bytes:4206},card:{url:"/assets/products/cakes-tiramisu.webp",width:480,height:360,bytes:21030},retina:{url:"/assets/products/cakes-tiramisu-retina.webp",width:960,height:720,bytes:92930},detail:{url:"/assets/products/cakes-tiramisu-detail.webp",width:1400,height:1050,bytes:234944},master:{url:"/assets/products/cakes-tiramisu-full.webp",width:1448,height:1086,bytes:467172}}},"cakes-double-chocolate":{kind:"board",variants:{thumbnail:{url:"/assets/products/cakes-double-chocolate-thumb.webp",width:240,height:180,bytes:3736},card:{url:"/assets/products/cakes-double-chocolate.webp",width:480,height:360,bytes:16856},retina:{url:"/assets/products/cakes-double-chocolate-retina.webp",width:960,height:720,bytes:66562},detail:{url:"/assets/products/cakes-double-chocolate-detail.webp",width:1400,height:1050,bytes:169630},master:{url:"/assets/products/cakes-double-chocolate-full.webp",width:1448,height:1086,bytes:350362}}}},et={products:st},at=t=>t.conceptImage?"/assets/products/"+t.conceptImage:"";function rt(t){const a=tt.products[t.id]??et.products[t.id];return t.image?t.image===a?.variants.card.url?a:null:t.imageStatus==="approved"&&t.conceptImage?null:a}function g(t){const a=rt(t),s=a?.variants,r=t.image||s?.card.url||at(t),e=t.detailImage||s?.detail.url||r;return{card:r,detail:e,full:t.fullImage||s?.master.url||e,cardWidth:s?.card.width??309,cardHeight:s?.card.height??309,detailWidth:s?.detail.width??309,detailHeight:s?.detail.height??309,retina:s?.retina?.url||"",thumbnail:s?.thumbnail?.url||r,transparent:a?.kind==="hero"&&!t.detailImage,cardTransparent:a?.kind==="hero",enhanced:e!==r}}const f=new Intl.NumberFormat("fa-IR",{maximumFractionDigits:3});function h(t){return String(t??"").replace(/[&<>"']/g,a=>({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"})[a])}function u(t){return/^\/(?:assets\/(?:products|heroes|videos|ingredients)\/[a-z0-9-]+\.(?:webp|avif|png|jpe?g|mp4|webm)|media\/[a-f0-9-]{36})$/i.test(t??"")?t:""}const nt=t=>u(g(t).card);function I(t,a,s,r,e=!1,d=t){const i=a?.tiers?.[t];if(!i)return`src="${t}"`;const o=a.tiers[r],w=s??i[1],c=o?.[1],l=p=>p?h(JSON.stringify(p)):"";return`src="${a.inline?.[t]??i[0]}" data-rose-photo-key="${d}" data-rose-upgrade="${w}"${!s&&i[2]?` data-rose-candidates="${l(i[2])}"`:""}${c?` data-rose-mobile="${c}"`:""}${o?.[2]?` data-rose-mobile-candidates="${l(o[2])}"`:""}${e?' data-rose-priority="high"':""}`}const dt="/assets/brand/rose-mark.webp";function $(t){const a=new Map(t.filter(([s])=>u(s)&&s.startsWith("/assets/")));return a.set(dt,"تصویر در دسترس نیست"),` data-rose-fallback="${h(JSON.stringify([...a]))}"`}function it(t,a,s,r=[]){const e=g({...t,image:"",detailImage:"",fullImage:""});return $([...r.map(d=>[d,"تصویر جایگزین محصول"]),[s?e.detail:e.card,"تصویر جایگزین محصول"],[e.card,"تصویر جایگزین محصول"],["/assets/products/"+a?.poster,"تصویر نمونهٔ دسته"]])}function k(t,a,s){const{amount:r,unit:e}=G(t,a,s);return r==null?"":`<bdi class="price">${f.format(r)}${e?` <small>${h(e)}</small>`:""}</bdi>`}function j(t,a,s=!1,r){const e=g(t),d=u(s?e.detail:e.card);if(!d)return`<span class="card-media media-placeholder" aria-hidden="true"><span>${L(a.icon)}</span></span>`;const i=s?`alt="${h(t.name)}" width="${e.detailWidth}" height="${e.detailHeight}" decoding="async"`:`alt="" width="${e.cardWidth}" height="${e.cardHeight}" decoding="async"`,o=t.imageStatus==="approved"?"":`<span class="${s?"detail-image-note":"card-image-note"}">${h(t.imageLabel||"تصویر مفهومی")}</span>`,w=`${Number(t.focalX??50)}% ${Number(t.focalY??56)}%`,c=u(e.retina),l=c?`${d} 1x, ${c} 2x`:"",p=r?.tiers?.[d],b=p?$([]):it(t,a,s,!s&&c?[d]:[]),n=I(d,r,s?d:void 0,void 0,s,s?u(e.card):d),m=s?`<img ${n} ${i}${b} fetchpriority="high"><a class="photo-expand" href="${u(e.full)||d}" target="_blank" rel="noopener" aria-label="نمایش تصویر در اندازهٔ کامل">تصویر کامل ↗</a>`:`<img ${n}${!p&&l?` srcset="${l}"`:""}${b} loading="lazy" fetchpriority="low" ${i}>`;return`<span class="card-media${(s?e.transparent:e.cardTransparent)?" product-cutout":""}" data-rose-photo style="--focal:${w}">${p?'<span class="rose-photo-placeholder" aria-hidden="true">ROSE</span>':""}${m}${o}</span>`}function v(t){return t.availability==="unavailable"?'<span class="item-status">ناموجود</span>':""}function ht(t,a,s,r){return`<article class="product-card">
    <button type="button" data-product="${h(t.id)}" aria-haspopup="dialog">
      ${j(t,a,!1,r)}
      <span class="product-info">
        <strong class="product-name">${h(t.name)}</strong>
        ${t.poem?`<span class="product-poem">${h(t.poem)}</span>`:""}
        <span class="product-description">${h(t.description)}</span>
        ${t.approvedIngredients?.length?`<span class="ingredient-summary">${h(t.approvedIngredients.slice(0,3).join("، "))}</span>`:""}
        ${t.variants?.length?`<span class="variant-hint">${f.format(t.variants.length)} انتخاب</span>`:""}
        <span class="card-bottom"><span>${k(t.price,s,t)} ${v(t)}</span><span class="card-arrow" aria-hidden="true">${L("arrow-left")}</span></span>
      </span>
    </button>
  </article>`}function ot(t){const a=t.items.find(({conceptImage:e})=>e===t.poster),s=a&&g(a),r=t.posterStatus!=="approved"&&!s?.transparent&&s?.enhanced?u(s.detail):"";return u(t.posterUrl)||r||u("/assets/products/"+t.poster)}function gt(t,a,s){const r=/^#[0-9a-f]{6}$/i.test(t.motion.color)?t.motion.color:"#cbdbac",e=ot(t),d=u(t.videoUrl)||u("/assets/videos/"+t.video);return`<section class="category-hero" data-motion="${h(t.motion.effect)}" style="--accent:${r}" aria-labelledby="category-title">
    <div class="category-copy">
      <p class="eyebrow" lang="en" dir="ltr"><span></span>${h(t.en)}</p>
      <h3 id="category-title">${h(t.name)}</h3>
      <p>${h(t.description)}</p>
    </div>
    <div class="category-scene" aria-hidden="true">
      <div class="category-visual" data-rose-photo>
        ${e?`<img ${I(e,s)}${$([["/assets/products/"+t.poster,"تصویر نمونهٔ دسته"]])} alt="" width="309" height="309" loading="lazy" fetchpriority="low" decoding="async">`:""}
        ${d?`<video muted loop playsinline preload="none"${s?"":` poster="${e}"`} data-source="${d}" hidden></video>`:""}
      </div>
      <div class="category-effects"><span class="motion-trace"></span><i></i><i></i><i></i><i></i><i></i></div>
      ${t.posterStatus==="approved"?"":'<span class="category-art-note">تصویر مفهومی</span>'}
    </div>
  </section>
  ${t.education?`<p class="category-education">${h(t.education)}</p>`:""}
  <div class="grid-heading"><h3>انتخاب از ${h(t.name)}</h3><span>${f.format(t.items.length)} آیتم</span></div>
  <div class="product-grid">${t.items.map(i=>ht(i,t,a,s)).join("")}</div>`}function mt(t,a,s,{specialIntro:r,specialPoem:e,delivery:d}={}){return`${j(t,a,!0,d)}
    <div class="detail-body">
      <p class="eyebrow menu-kicker" lang="en" dir="ltr"><span></span>${h(a.en)}</p>
      <h2 id="detail-title">${h(t.name)}</h2>
      ${t.en?`<p lang="en" dir="ltr" class="detail-name-en">${h(t.en)}</p>`:""}
      ${e||t.poem?`<p class="detail-poem">${h(e||t.poem)}</p>`:""}
      ${r||t.description?`<p>${h(r||t.description)}</p>`:""}
      ${t.price==null?v(t):`<div class="detail-price"><span>قیمت ${v(t)}</span>${k(t.price,s,t)}</div>`}
      ${t.price!=null&&t.priceNeedsReview?"<p>قیمت این آیتم در انتظار تأیید کافه است.</p>":""}
      ${t.approvedIngredients?.length?`<section class="variants"><h3>ترکیبات</h3><ul>${t.approvedIngredients.map(i=>`<li>${h(i)}</li>`).join("")}</ul></section>`:""}
      ${t.serving?`<p>${h(t.serving)}</p>`:""}
      ${t.variants?.length?`<section class="variants"><h3>انتخاب‌ها</h3><ul>${t.variants.map(({name:i,price:o})=>`<li>${h(i)}${o==null?"":` · ${k(o,s,t)}`}</li>`).join("")}</ul></section>`:""}
    </div>`}export{ct as _,lt as a,ut as b,pt as c,u as d,h as e,L as f,rt as g,I as h,g as i,wt as j,ht as k,mt as l,gt as m,f as n,nt as p,bt as s};
