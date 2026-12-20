document.addEventListener("DOMContentLoaded", () => {
  // 1. Mobile Navigation Toggle & Scroll-to-Top
  const menuBtn = document.getElementById("menuToggle");
  const navLinks = document.getElementById("navLinks");
  menuBtn?.addEventListener("click", () => navLinks.classList.toggle("show"));

  const scrollTopBtn = document.getElementById("scrollTopBtn");
  scrollTopBtn?.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));

  // 2. Hero Slider (index.html)
  const slides = document.querySelectorAll(".slide");
  const dots = document.querySelectorAll(".slider-dot");
  let currentSlide = 0;

  const showSlide = (n) => {
    if (!slides.length) return;
    slides[currentSlide].classList.remove("active");
    dots[currentSlide]?.classList.remove("active");
    currentSlide = (n + slides.length) % slides.length;
    slides[currentSlide].classList.add("active");
    dots[currentSlide]?.classList.add("active");
  };

  dots.forEach((dot) => {
    dot.addEventListener("click", () => showSlide(Number(dot.dataset.index)));
  });

  if (slides.length) {
    setInterval(() => showSlide(currentSlide + 1), 5000);
  }

  // 3. Global Modal & Form Handling
  const modal = document.getElementById("globalModal");
  const modalTitle = document.getElementById("modalTitle");
  const modalDesc = document.getElementById("modalDesc");
  const modalSuccess = document.getElementById("modalSuccess");

  function openEnquiryModal(title, desc) {
    if (!modal) return;
    if (title && modalTitle) modalTitle.textContent = title;
    if (desc && modalDesc) modalDesc.textContent = desc;
    if (modalSuccess) modalSuccess.style.display = "none";
    modal.classList.add("open");
  }

  document.addEventListener("click", (e) => {
    if (e.target.closest(".open-enquiry-btn")) {
      const btn = e.target.closest(".open-enquiry-btn");
      openEnquiryModal(btn.dataset.title || "Course & Demo Enquiry", btn.dataset.desc);
    }
  });

  document.getElementById("closeGlobalModal")?.addEventListener("click", () => modal?.classList.remove("open"));
  modal?.addEventListener("click", (e) => {
    if (e.target === modal) modal.classList.remove("open");
  });

  document.querySelectorAll("form").forEach((form) => {
    form.addEventListener("submit", (e) => {
      e.preventDefault();
      const banner = form.querySelector(".success-banner");
      if (banner) banner.style.display = "block";
      form.reset();
    });
  });

  // 4. Most Popular Courses Grid (index.html)
  const popularCourses = [
    {
      title: "Certificate Course in Data Science",
      duration: "3 Months",
      badge: "Data & AI",
      gradient: "linear-gradient(135deg, #0f172a, #1e3a8a)",
      desc: "Master Python, NumPy, Pandas, data visualization, machine learning algorithms, and cloud deployment."
    },
    {
      title: "Certificate Course in Advanced Accounting (CAA)",
      duration: "6 Months",
      badge: "Accounting",
      gradient: "linear-gradient(135deg, #065f46, #059669)",
      desc: "Tally Prime, GST return filing, TDS computation, Income Tax returns, Advanced Excel, and Auditing."
    },
    {
      title: "Certificate Course in Full Stack Development",
      duration: "8 Months",
      badge: "Web Development",
      gradient: "linear-gradient(135deg, #172554, #2563eb)",
      desc: "Build complete applications using HTML, CSS, JavaScript, React, Node.js, and SQL/MongoDB databases."
    },
    {
      title: "Certificate Course in Python Programming",
      duration: "2 Months",
      badge: "Programming",
      gradient: "linear-gradient(135deg, #1e3a8a, #0284c7)",
      desc: "Learn Python fundamentals, OOP, scripting, automation, and real-world software project development."
    },
    {
      title: "Certificate Course in Tally Prime",
      duration: "2 Months",
      badge: "Finance",
      gradient: "linear-gradient(135deg, #991b1b, #d62828)",
      desc: "Company creation, voucher entry, GST compliance, inventory management, payroll, and business reporting."
    },
    {
      title: "Diploma in Digital Graphics & Animation (DDGA)",
      duration: "6 Months",
      badge: "Design & VFX",
      gradient: "linear-gradient(135deg, #701a75, #db2777)",
      desc: "Master Photoshop, Illustrator, CorelDRAW, After Effects, Premiere Pro, and modern web design tools."
    }
  ];

  const homePopularGrid = document.getElementById("homePopularCourses");
  if (homePopularGrid) {
    homePopularGrid.innerHTML = popularCourses.map((course) => `
      <article class="card">
        <div class="card-banner" style="background: ${course.gradient};">
          <span class="card-badge">${course.badge}</span>
          <strong style="font-size:1.15rem; line-height:1.3;">${course.title}</strong>
        </div>
        <div class="card-body">
          <div>
            <div class="card-meta-row">
              <span>⭐ 4.9 (3 Reviews)</span>
              <span>Duration: ${course.duration}</span>
            </div>
            <h3>${course.title}</h3>
            <p>${course.desc}</p>
          </div>
          <div class="card-footer">
            <span>90% Placement Support</span>
            <button class="btn btn-red open-enquiry-btn" data-title="${course.title}" style="padding:0.45rem 0.95rem; font-size:0.85rem;">Learn More</button>
          </div>
        </div>
      </article>
    `).join("");
  }

  // 5. Blog Preview Cards (index.html)
  const blogArticles = [
    {
      title: "Skills Matter More Than Degrees",
      tag: "Career",
      excerpt: "In today's fast-changing, AI-driven world, employers prioritize practical abilities and problem-solving."
    },
    {
      title: "Digital Marketing vs Performance Marketing with AI",
      tag: "Marketing",
      excerpt: "How AI-powered analytics and automation deliver measurable leads, higher ROI, and smarter campaigns."
    },
    {
      title: "Architecture as a Career",
      tag: "Design",
      excerpt: "Blending creativity, CAD technology, and sustainable planning for modern smart infrastructure."
    },
    {
      title: "The Next Five Years of AI",
      tag: "Technology",
      excerpt: "How intelligent automation and data-driven systems will reshape everyday work and learning."
    }
  ];

  const homeBlogPreview = document.getElementById("homeBlogPreview");
  if (homeBlogPreview) {
    homeBlogPreview.innerHTML = blogArticles.map((post) => `
      <article class="card">
        <div class="card-body">
          <div>
            <div class="card-meta-row">
              <span style="color:var(--red);">${post.tag}</span>
              <span>Latest Article</span>
            </div>
            <h3>${post.title}</h3>
            <p>${post.excerpt}</p>
          </div>
          <div class="card-footer">
            <a href="blogs.html" style="color:var(--red); text-decoration:none;">Read More &rarr;</a>
          </div>
        </div>
      </article>
    `).join("");
  }

  // 6. Courses Page: 7-Category Directory (courses.html)
  const catalog = {
    software: { n: 1, t: "Software & Programming", list: [["Certificate Course in C Programming", "2 Months", "#4c1d95"], ["Certificate Course in C++ Programming", "2 Months", "#9d174d"], ["Certificate Course in Data Science", "3 Months", "#0f172a"], ["Certificate Course in Data Structures", "2 Months", "#164e63"], ["Certificate Course in Full Stack Development", "8 Months", "#172554"], ["Certificate Course in Java Programming", "2 Months", "#3b0764"], ["Certificate Course in MySQL Server", "2 Months", "#b45309"], ["Certificate Course in PHP Programming", "2 Months", "#4338ca"], ["Certificate Course in Python Programming", "2 Months", "#1e3a8a"], ["Certificate Course in Data Analyst", "2 Months", "#0369a1"], ["Certificate Course in Power BI", "2 Months", "#292524"]] },
    accounting: { n: 2, t: "Accounting", list: [["Certificate Course in Tally Prime", "2 Months", "#065f46"], ["Certificate Course in Advanced Accounting (CAA)", "6 Months", "#1e3a8a"], ["Certificate Course in GST & Taxation", "2 Months", "#991b1b"], ["Certificate Course in Advanced Excel", "1 Month", "#14532d"]] },
    animation: { n: 3, t: "Animation", list: [["Certificate Course in Animation", "12 Months", "#701a75"], ["Certificate Course in Video Editing & VFX", "4 Months", "#312e81"]] },
    diploma: { n: 4, t: "Diploma Courses", list: [["Diploma in Graphics & Office Automation (DCGA)", "6 Months", "#9a3412"], ["Diploma in Digital Graphics & Animation (DDGA)", "6 Months", "#be185d"], ["Diploma in Information Technology (DCIT)", "6 Months", "#1e293b"]] },
    design: { n: 5, t: "Design", list: [["Certificate Course in Graphics & Illustration", "6 Months", "#be185d"], ["Certificate Course in Canva", "1 Month", "#0284c7"], ["Certificate Course in UI/UX Design", "3 Months", "#4c1d95"]] },
    development: { n: 6, t: "Development", list: [["Certificate Course in Web Development", "6 Months", "#0284c7"], ["Certificate Course in React.js Development", "2 Months", "#0f172a"]] },
    marketing: { n: 7, t: "Digital Marketing", list: [["Certificate Course in Digital Marketing", "3 Months", "#b91c1c"]] }
  };

  const courseItemsGrid = document.getElementById("courseItemsGrid");
  const loadCategory = (key) => {
    if (!courseItemsGrid || !catalog[key]) return;
    document.getElementById("categoryNumber").textContent = catalog[key].n;
    document.getElementById("categoryTitle").textContent = catalog[key].t;
    courseItemsGrid.innerHTML = catalog[key].list.map(([name, dur, bg]) => `
      <div class="course-item open-enquiry-btn" data-title="${name}">
        <div class="course-icon-box" style="background:${bg}; font-size:0.75rem;">${name.replace("Certificate Course in ", "").replace("Diploma in ", "").slice(0, 6).toUpperCase()}</div>
        <div class="course-info"><h4>${name}</h4><span>${dur}</span></div>
      </div>
    `).join("");
  };

  document.querySelectorAll(".cat-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      document.querySelectorAll(".cat-btn").forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      loadCategory(btn.dataset.cat);
    });
  });
  loadCategory("software");

  // 7. Courses Page: Working Professionals Grid (courses.html)
  const workingProList = [
    { title: "Diploma Course in Digital Graphics & Animation (DDGA)", cat: "diploma", dur: "6 Months", bg: "linear-gradient(135deg, #e11d48, #f97316)" },
    { title: "Diploma Course in Information Technology (DCIT)", cat: "software", dur: "6 Months", bg: "linear-gradient(135deg, #1e293b, #0f766e)" },
    { title: "Diploma Course in Graphics & Office Automation (DCGA)", cat: "design", dur: "6 Months", bg: "linear-gradient(135deg, #db2777, #fb7185)" },
    { title: "Certificate Course in Tally Prime & GST", cat: "accounting", dur: "2 Months", bg: "linear-gradient(135deg, #065f46, #10b981)" },
    { title: "Certificate Course in Digital Marketing", cat: "marketing", dur: "3 Months", bg: "linear-gradient(135deg, #991b1b, #ef4444)" }
  ];

  const proCardsGrid = document.getElementById("proCardsGrid");
  const loadProCourses = (filter = "all") => {
    if (!proCardsGrid) return;
    const filtered = filter === "all" ? workingProList : workingProList.filter((item) => item.cat === filter);
    proCardsGrid.innerHTML = filtered.map((item) => `
      <article class="card open-enquiry-btn" data-title="${item.title}" style="cursor:pointer;">
        <div class="card-banner" style="background:${item.bg};">
          <span class="card-badge">Working Professionals</span>
          <strong style="font-size:1.15rem;">${item.title}</strong>
        </div>
        <div class="card-body">
          <h3>${item.title}</h3>
          <div class="card-footer">
            <span>Duration: ${item.dur}</span>
            <span style="color:var(--red);">Enquire &rarr;</span>
          </div>
        </div>
      </article>
    `).join("");
  };

  document.querySelectorAll(".filter-pill").forEach((pill) => {
    pill.addEventListener("click", () => {
      document.querySelectorAll(".filter-pill").forEach((p) => p.classList.remove("active"));
      pill.classList.add("active");
      loadProCourses(pill.dataset.pro);
    });
  });
  loadProCourses("all");
});
