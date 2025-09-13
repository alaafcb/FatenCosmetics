
/* ========== إعدادات عامة ========== */
const BRAND_NAME = "فاتن للتجميل"; // سيتم عرض الشعار على كل الصفحات
const NAV_LINKS = [
  { href: "index.html", key: "home", text: "الرئيسية", icon: "fa-house" },
  { href: "products.html", key: "products", text: "المنتجات", icon: "fa-bag-shopping" },
  { href: "about.html", key: "about", text: "من نحن", icon: "fa-circle-info" },
  { href: "contact.html", key: "contact", text: "تواصل معنا", icon: "fa-envelope" },
  { href: "login.html", key: "login", text: "دخول", icon: "fa-right-to-bracket" }
];

function buildHeader(activeKey){
  const navItems = NAV_LINKS.map(l => `
    <li class="nav-item">
      <a class="nav-link ${l.key===activeKey?"active fw-bold text-primary":""}" href="${l.href}">
        <i class="fa-solid ${l.icon}"></i> ${l.text}
      </a>
    </li>
  `).join("");

  return `
  <nav class="navbar navbar-expand-lg bg-white" aria-label="الملاحة">
    <div class="container">
      <a class="navbar-brand d-flex align-items-center" href="index.html">
        <span class="logo-mark">ف</span><span class="ms-2 brand-text">${BRAND_NAME}</span>
      </a>
      <button class="navbar-toggler" type="button" data-bs-toggle="collapse" data-bs-target="#navMenu" aria-controls="navMenu" aria-expanded="false" aria-label="تبديل القائمة">
        <span class="navbar-toggler-icon"></span>
      </button>
      <div class="collapse navbar-collapse" id="navMenu">
        <ul class="navbar-nav ms-auto mb-2 mb-lg-0">
          ${navItems}
        </ul>
      </div>
    </div>
  </nav>
  `;
}

function buildFooter(){
  const year = new Date().getFullYear();
  return `
  <footer class="site-footer border-top mt-5 py-4">
    <div class="container d-flex flex-column flex-md-row justify-content-between align-items-center gap-3">
      <div>&copy; ${year} ${BRAND_NAME}. جميع الحقوق محفوظة.</div>
      <div class="d-flex gap-3">
        <a href="#" aria-label="انستغرام"><i class="fa-brands fa-instagram"></i></a>
        <a href="#" aria-label="تيك توك"><i class="fa-brands fa-tiktok"></i></a>
        <a href="#" aria-label="تويتر"><i class="fa-brands fa-x-twitter"></i></a>
      </div>
    </div>
  </footer>`;
}

(function injectLayout(){
  const headerMount = document.getElementById("site-header");
  const footerMount = document.getElementById("site-footer");
  if(headerMount){
    const activeKey = headerMount.getAttribute("data-active") || "home";
    headerMount.innerHTML = buildHeader(activeKey);
  }
  if(footerMount){
    footerMount.innerHTML = buildFooter();
  }

  // ضع اسم العلامة في أي عنصر يحمل الصنف brand-name
  document.querySelectorAll(".brand-name").forEach(el => el.textContent = BRAND_NAME);
})();

/* ========== تحقق النماذج (Validation) ========== */
function enableValidation(formId, extraChecks){
  const form = document.getElementById(formId);
  if(!form) return;
  form.addEventListener("submit", (e)=>{
    if(extraChecks && !extraChecks()) {
      e.preventDefault();
      e.stopPropagation();
    }
    if(!form.checkValidity()){
      e.preventDefault();
      e.stopPropagation();
    }
    form.classList.add("was-validated");
  });
}

// تواصل معنا
enableValidation("contactForm");

// تسجيل الدخول
enableValidation("loginForm");

// إنشاء حساب + تحقق كلمة المرور
enableValidation("signupForm", ()=>{
  const p1 = document.getElementById("signupPassword");
  const p2 = document.getElementById("signupPassword2");
  const ok = p1 && p2 && p1.value === p2.value;
  if(!ok){
    document.getElementById("signupPassword2").setCustomValidity("mismatch");
  } else {
    document.getElementById("signupPassword2").setCustomValidity("");
  }
  return ok;
});

/* ========== سلايدر بسيط (بدون jQuery) ========== */
(function simpleSlider(){
  const wrap = document.getElementById("homeSlider");
  if(!wrap) return;
  const slides = wrap.querySelector(".slides");
  const imgs = Array.from(slides.querySelectorAll("img"));
  const dotsWrap = wrap.querySelector(".dots");
  let i = 0;

  // إعداد النقاط
  imgs.forEach((_, idx)=>{
    const b = document.createElement("button");
    b.setAttribute("aria-label", `شريحة ${idx+1}`);
    b.addEventListener("click", ()=> go(idx));
    dotsWrap.appendChild(b);
  });

  function update(){
    slides.style.transform = `translateX(-${i*100}%)`;
    dotsWrap.querySelectorAll("button").forEach((d, idx)=>{
      d.classList.toggle("active", idx===i);
    });
  }
  function go(idx){
    i = (idx + imgs.length) % imgs.length;
    update();
  }

  wrap.querySelector(".prev").addEventListener("click", ()=> go(i-1));
  wrap.querySelector(".next").addEventListener("click", ()=> go(i+1));

  // تشغيل تلقائي
  setInterval(()=> go(i+1), 5000);
  update();
})();
