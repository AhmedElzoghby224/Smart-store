
export default {
  async fetch(request) {
    if (request.method !== "GET" && request.method !== "HEAD") {
      return new Response("Method Not Allowed", { status: 405 });
    }

    const response = await fetch(
      "https://raw.githubusercontent.com/AhmedElzoghby224/Smart-store/main/index.html"
    );

    if (!response.ok) {
      return new Response("Store file not found", { status: 502 });
    }

    let page = await response.text();

    const style = `
<style>
body {background:#f7f8fa!important;color:#252525}
header {padding:16px 6%!important;background:#fffffffa!important;box-shadow:0 5px 25px #17255412!important}
.logo {font-size:25px!important;letter-spacing:1.5px;color:#a77b2f!important}
.cart,.btn,.add {transition:all .25s ease!important}
.cart {padding:10px 20px!important;font-weight:800!important}
.hero {padding:85px 6% 75px!important;background:radial-gradient(circle at 15% 20%,#f2e5c9 0,transparent 28%),linear-gradient(120deg,#fff 0%,#f8f3e9 55%,#fff 100%)!important}
.hero h1 {font-size:clamp(34px,6vw,60px)!important;line-height:1.5!important}
.hero p {font-size:16px!important;line-height:2!important}
.btn {font-size:clamp(14px,1.8vw,19px)!important;padding:clamp(10px,1.5vw,15px) clamp(20px,3vw,32px)!important;white-space:nowrap!important;box-shadow:0 8px 20px #b58a3a35}
.btn:hover,.add:hover {transform:translateY(-3px)}
.wrap {max-width:1320px!important;padding:48px 5%!important}
h2 {font-size:27px!important;margin-bottom:22px!important}
.search {padding:16px 20px!important;border-radius:15px!important}
.categories button {padding:10px 18px!important;transition:.2s}
.grid {grid-template-columns:repeat(auto-fit,minmax(220px,1fr))!important;gap:23px!important}
.product {border-radius:20px!important;box-shadow:0 8px 28px #1725540d!important;transition:transform .25s,box-shadow .25s!important}
.product:hover {transform:translateY(-7px)!important;box-shadow:0 18px 35px #17255418!important}
.pic {height:225px!important;background:#f4f4f4!important}
.info {padding:18px!important;gap:9px!important}
.info h3 {font-size:16px!important}
.price {font-size:20px!important}
.add {padding:11px!important;border-radius:12px!important;font-weight:800!important}
.notice {border-radius:17px!important;padding:19px!important;line-height:2!important}
footer {padding:38px 15px!important;background:#252525!important;color:#eee!important}
#cartPanel {backdrop-filter:blur(5px)}
.cartbox {border-radius:22px!important;padding:25px!important}
.ss-top {display:block!important;width:100%!important;box-sizing:border-box!important;min-height:44px!important;height:auto!important;padding:12px 10px!important;overflow:visible!important;white-space:normal!important;text-align:center!important;line-height:1.8!important;font-size:14px!important;color:#fff!important;background:#252525!important;position:relative!important;z-index:20!important}
.ss-trust {max-width:1200px;margin:25px auto 0;padding:0 5%;display:grid;grid-template-columns:repeat(3,1fr);gap:14px}
.ss-trust article,.ss-benefit article {background:white;border:1px solid #eee8dc;border-radius:17px;padding:19px 12px;text-align:center;box-shadow:0 6px 20px #17255408}
.ss-trust strong,.ss-benefit strong {display:block;color:#9a712d;font-size:16px;margin-bottom:5px}
.ss-trust span,.ss-benefit span {font-size:12px;color:#777;line-height:1.8}
.ss-benefits {max-width:1200px;margin:15px auto 45px;padding:0 5%}
.ss-benefits h2 {text-align:center;margin-bottom:22px}
.ss-benefit-grid {display:grid;grid-template-columns:repeat(3,1fr);gap:16px}
.ss-benefit article {padding:25px 16px}
.ss-icon {font-size:30px;display:block;margin-bottom:10px}
@media(max-width:600px) {
 .hero {padding:55px 5% 48px!important}
 .hero p {font-size:14px!important}
 .wrap {padding:32px 4%!important}
 .grid {grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
 .pic {height:155px!important}
 .info {padding:11px!important}
 .ss-trust {gap:7px;padding:0 3%}
 .ss-trust article {padding:13px 5px}
 .ss-trust strong {font-size:12px}
 .ss-trust span {font-size:10px}
 .ss-benefit-grid {grid-template-columns:1fr}
 .ss-benefits {padding:0 4%}
 .logo {font-size:19px!important}
}
/* SMART STORE PREMIUM DESIGN */
:root{
  --bg:#faf8f3;
  --gold:#b58a3a;
  --ink:#24211c;
}
body{
  background:linear-gradient(180deg,#fffdf9,#f7f4ed)!important;
}
header{
  min-height:76px!important;
  padding:15px 5%!important;
  border-bottom:1px solid #eee5d6!important;
}
.logo{
  font-size:28px!important;
  letter-spacing:2px!important;
}
.hero{
  min-height:360px!important;
  padding:90px 6%!important;
  background:radial-gradient(ellipse at 15% 20%,#ead8b6,transparent 35%),linear-gradient(120deg,#fff,#f8f1e5)!important;
  border-radius:0 0 35px 35px!important;
}
.hero h1{
  font-size:clamp(32px,5vw,58px)!important;
  font-weight:900!important;
}
.hero p{
  max-width:650px!important;
  margin:18px auto!important;
  color:#6e685e!important;
  line-height:2!important;
}
.btn{
  border-radius:999px!important;
  background:linear-gradient(135deg,#c9a45d,#a77b2f)!important;
  color:white!important;
  font-weight:900!important;
  padding:14px 25px!important;
}
.wrap{
  max-width:1440px!important;
  padding:55px 5%!important;
}
.wrap h2{
  font-size:30px!important;
  font-weight:900!important;
}
.grid{
  grid-template-columns:repeat(auto-fit,minmax(230px,1fr))!important;
  gap:24px!important;
}
.product{
  border:1px solid #eee7db!important;
  border-radius:22px!important;
  background:white!important;
  box-shadow:0 8px 28px #4c3b1b0b!important;
  overflow:hidden!important;
}
.product:hover{
  transform:translateY(-5px)!important;
  box-shadow:0 18px 38px #4c3b1b18!important;
}
.pic{
  height:250px!important;
  background:#f5f2eb!important;
}
.info{
  padding:18px!important;
  gap:12px!important;
}
.info h3{
  font-size:16px!important;
  line-height:1.8!important;
}
.price{
  color:#98702c!important;
  font-size:21px!important;
  font-weight:900!important;
}
.add{
  border-radius:999px!important;
  background:#28251f!important;
  color:white!important;
  font-weight:800!important;
  padding:12px!important;
}
.add:hover{
  background:#a77b2f!important;
}
footer{
  background:linear-gradient(135deg,#29251f,#40372a)!important;
  border-radius:28px 28px 0 0!important;
}
@media(max-width:600px){
  .hero{min-height:0!important;padding:55px 5%!important}
  .wrap{padding:35px 4%!important}
  .grid{grid-template-columns:repeat(2,minmax(0,1fr))!important;gap:12px!important}
  .pic{height:160px!important}
  .info{padding:12px!important}
  .info h3{font-size:13px!important}
  .price{font-size:17px!important}
  .add{font-size:12px!important;padding:10px 8px!important}
}

.product {
  transition:transform .3s ease,box-shadow .3s ease!important;
}
.pic {
  overflow:hidden!important;
}
.pic img {
  transition:transform .45s ease!important;
}
.add {
  transition:background .25s ease,transform .25s ease!important;
}
.add:active {
  transform:scale(.97)!important;
}
@media (hover:hover) and (pointer:fine) {
  .product:hover {
    transform:translateY(-8px)!important;
    box-shadow:0 20px 42px #4c3b1b20!important;
  }
  .product:hover .pic img {
    transform:scale(1.07)!important;
  }
  .add:hover {
    background:#b58a3a!important;
    color:white!important;
  }
}
</style>`;

    const topbar = `
<div class="ss-top" dir="rtl" style="display:block;width:100%;min-height:44px;padding:12px 10px;background:#252525;color:#ffffff;text-align:center;font-family:Arial,sans-serif;font-size:14px;line-height:1.8;white-space:normal;overflow:visible;box-sizing:border-box;">
✨ أهلاً بيك في SMART STORE — اختيارات مميزة وطلب سهل عبر واتساب
</div>`;

    const trust = `
<div class="ss-trust">
 <article><strong>🛍️ تشكيلة متنوعة</strong><span>منتجات مختارة لاحتياجاتك اليومية</span></article>
 <article><strong>💬 طلب سهل</strong><span>تواصل مباشر لتأكيد طلبك</span></article>
 <article><strong>🤝 تعامل واضح</strong><span>تأكيد السعر والتوافر قبل الاتفاق</span></article>
</div>`;

    const benefits = `
<section class="ss-benefits">
 <h2>ليه تختار <span>SMART STORE</span>؟</h2>
 <div class="ss-benefit-grid">
 <article><span class="ss-icon">📱</span><strong>تجربة تسوق سهلة</strong><span>ابحث عن المنتج وأضفه للسلة بسهولة.</span></article>
  <article><span class="ss-icon">💬</span><strong>خدمة عملاء مباشرة</strong><span>تواصل معنا للاستفسار عن المنتجات والطلبات.</span></article>
 </div>
</section>`;

    page = page.replace("</head>", style + "\n</head>");
    page = page.replace("<body>", "<body>\n" + topbar);
    page = page.replace('<footer>', trust + benefits + '\n<footer>');

    return new Response(
      request.method === "HEAD" ? null : page,
      {
        status: 200,
        headers: {
          "Content-Type": "text/html; charset=UTF-8",
          "Cache-Control": "no-store"
        }
      }
    );
  }
};
