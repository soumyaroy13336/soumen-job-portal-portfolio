(function () {
  const DATA = window.PORTFOLIO_DATA;
  const VERIFIED_JOBS = Array.isArray(window.VERIFIED_JOBS) ? window.VERIFIED_JOBS : [];
  const STORAGE_JOBS_KEY = "soumen_portal_jobs_v3";
  const STORAGE_PROFILE_KEY = "soumen_portal_profile_v1";
  const STORAGE_THEME_KEY = "soumen_portal_theme_v1";

  let jobs = loadJobs();
  let profile = loadProfile();
  let currentCvTrack = "hr";
  let currentSkillTab = "hr";
  let currentProjFilter = "All";
  let jobViewMode = "cards"; // "cards" | "table"

  // ================= HELPERS =================
  const $ = (sel, root = document) => root.querySelector(sel);
  const $$ = (sel, root = document) => Array.from(root.querySelectorAll(sel));

  function esc(str = "") {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  let toastTimer;
  function showToast(msg) {
    const el = $("#toast");
    el.textContent = msg;
    el.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => el.classList.remove("show"), 3200);
  }

  function copyText(text, label = "Copied!") {
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        () => showToast(label),
        () => fallbackCopy(text, label)
      );
    } else {
      fallbackCopy(text, label);
    }
  }

  function fallbackCopy(text, label) {
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
    showToast(label);
  }

  function loadJobs() {
    try {
      const raw = localStorage.getItem(STORAGE_JOBS_KEY);
      if (raw) {
        const parsed = JSON.parse(raw);
        if (Array.isArray(parsed) && parsed.length > 0) return parsed;
      }
    } catch (_) {}
    const seed = VERIFIED_JOBS.length ? VERIFIED_JOBS : DATA.starterJobs;
    return seed.map((j) => ({ ...j }));
  }

  function saveJobs() {
    localStorage.setItem(STORAGE_JOBS_KEY, JSON.stringify(jobs));
  }

  function loadProfile() {
    try {
      const raw = localStorage.getItem(STORAGE_PROFILE_KEY);
      if (raw) return { ...DATA.profile, ...JSON.parse(raw) };
    } catch (_) {}
    return { ...DATA.profile };
  }

  function saveProfile() {
    localStorage.setItem(STORAGE_PROFILE_KEY, JSON.stringify(profile));
  }

  function openModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = false;
  }

  function closeModal(id) {
    const el = document.getElementById(id);
    if (el) el.hidden = true;
  }

  // ================= STARFIELD CANVAS =================
  function initStarfield() {
    const canvas = $("#starfield");
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    let stars = [];

    function resize() {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
      stars = Array.from({ length: Math.min(90, Math.floor((canvas.width * canvas.height) / 14000)) }, () => ({
        x: Math.random() * canvas.width,
        y: Math.random() * canvas.height,
        r: Math.random() * 1.4 + 0.3,
        a: Math.random() * 0.65 + 0.25,
        d: Math.random() * 0.015 + 0.004
      }));
    }

    function draw() {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      for (const s of stars) {
        s.a += s.d;
        if (s.a > 0.9 || s.a < 0.2) s.d = -s.d;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2);
        ctx.fillStyle = `rgba(216, 180, 254, ${s.a.toFixed(2)})`;
        ctx.fill();
      }
      requestAnimationFrame(draw);
    }

    resize();
    window.addEventListener("resize", resize);
    draw();
  }

  // ================= NAVIGATION =================
  const VALID_VIEWS = ["home", "about", "projects", "resume", "portal"];

  function navigateTo(view) {
    const target = VALID_VIEWS.includes(view) ? view : "home";
    $$(".view").forEach((v) => v.classList.toggle("active", v.id === `view-${target}`));
    $$(".nav-link").forEach((a) => a.classList.toggle("active", a.dataset.nav === target));
    $("#navLinks").classList.remove("open");
    $("#navToggle").setAttribute("aria-expanded", "false");
    if (window.location.hash !== `#${target}`) {
      history.replaceState(null, "", `#${target}`);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function bindNav() {
    document.addEventListener("click", (e) => {
      const navEl = e.target.closest("[data-nav]");
      if (navEl) {
        e.preventDefault();
        navigateTo(navEl.dataset.nav);
      }
      const closeBtn = e.target.closest("[data-close]");
      if (closeBtn) closeModal(closeBtn.dataset.close);
      if (e.target.classList.contains("modal-backdrop")) {
        e.target.hidden = true;
      }
    });

    $("#navToggle").addEventListener("click", () => {
      const links = $("#navLinks");
      const isOpen = links.classList.toggle("open");
      $("#navToggle").setAttribute("aria-expanded", String(isOpen));
    });

    window.addEventListener("hashchange", () => {
      const h = window.location.hash.replace("#", "").toLowerCase();
      if (VALID_VIEWS.includes(h)) navigateTo(h);
    });

    const initial = window.location.hash.replace("#", "").toLowerCase();
    navigateTo(VALID_VIEWS.includes(initial) ? initial : "home");
  }

  // ================= TYPEWRITER =================
  function initTypewriter() {
    const el = $("#typewriterText");
    if (!el) return;
    const roles = DATA.profile.roles;
    let roleIdx = 0;
    let charIdx = 0;
    let deleting = false;

    function tick() {
      const word = roles[roleIdx];
      if (!deleting) {
        el.textContent = word.slice(0, ++charIdx);
        if (charIdx === word.length) {
          deleting = true;
          return setTimeout(tick, 1700);
        }
        setTimeout(tick, 62);
      } else {
        el.textContent = word.slice(0, --charIdx);
        if (charIdx === 0) {
          deleting = false;
          roleIdx = (roleIdx + 1) % roles.length;
          return setTimeout(tick, 320);
        }
        setTimeout(tick, 32);
      }
    }
    tick();
  }

  // ================= SOCIAL ICONS =================
  function renderSocials() {
    const icons = [
      { label: "GitHub", url: profile.github, svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M12 .5C5.65.5.5 5.65.5 12c0 5.08 3.29 9.39 7.86 10.91.57.1.78-.25.78-.55v-2.16c-3.2.7-3.87-1.36-3.87-1.36-.52-1.33-1.28-1.69-1.28-1.69-1.05-.72.08-.7.08-.7 1.16.08 1.77 1.19 1.77 1.19 1.03 1.77 2.7 1.26 3.36.96.1-.75.4-1.26.73-1.55-2.55-.29-5.23-1.28-5.23-5.68 0-1.26.45-2.28 1.18-3.09-.12-.29-.51-1.46.11-3.05 0 0 .97-.31 3.17 1.18a11 11 0 0 1 5.77 0c2.2-1.49 3.17-1.18 3.17-1.18.62 1.59.23 2.76.11 3.05.74.81 1.18 1.83 1.18 3.09 0 4.41-2.69 5.39-5.25 5.67.41.36.78 1.06.78 2.13v3.16c0 .3.21.66.79.55A11.51 11.51 0 0 0 23.5 12C23.5 5.65 18.35.5 12 .5z"/></svg>` },
      { label: "LinkedIn", url: profile.linkedin, svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="currentColor"><path d="M19 3A2 2 0 0 1 21 5v14a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h14m-.5 15.5v-5.3a3.26 3.26 0 0 0-3.26-3.26c-.85 0-1.84.52-2.28 1.3v-1.11h-2.79v8.37h2.79v-4.93c0-.77.62-1.4 1.39-1.4a1.4 1.4 0 0 1 1.4 1.4v4.93h2.75M6.88 8.56a1.68 1.68 0 0 0 1.68-1.68c0-.93-.75-1.69-1.68-1.69a1.69 1.69 0 0 0-1.69 1.69c0 .93.76 1.68 1.69 1.68m1.39 9.94v-8.37H5.5v8.37h2.77z"/></svg>` },
      { label: "Twitter / X", url: profile.twitter, svg: `<svg width="17" height="17" viewBox="0 0 24 24" fill="currentColor"><path d="M18.9 2H22l-6.77 7.74L23.2 22h-6.24l-4.88-6.39L6.49 22H3.38l7.24-8.28L1 2h6.4l4.41 5.83L18.9 2zm-1.1 18h1.73L6.47 3.9H4.62L17.8 20z"/></svg>` },
      { label: "Email", url: `mailto:${profile.email}`, svg: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="4" width="20" height="16" rx="2"/><polyline points="22,6 12,13 2,6"/></svg>` }
    ];
    const html = icons
      .map(
        (i) =>
          `<a href="${esc(i.url)}" ${i.url.startsWith("http") ? 'target="_blank" rel="noopener noreferrer"' : ""} class="social-btn" aria-label="${esc(i.label)}" title="${esc(i.label)}">${i.svg}</a>`
      )
      .join("");
    $("#homeSocialRow").innerHTML = html;
    $("#footerSocialRow").innerHTML = html;
  }

  // ================= ABOUT RENDERING =================
  function renderAbout() {
    $("#hobbyList").innerHTML = DATA.hobbies.map((h) => `<li>✦ ${esc(h)}</li>`).join("");

    $("#experienceList").innerHTML = DATA.experience
      .map(
        (exp) => `
        <div class="exp-item">
          <h4>${esc(exp.role)}</h4>
          <div class="exp-meta">${esc(exp.company)} · ${esc(exp.location)} · ${esc(exp.period)}</div>
          <ul>${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
        </div>`
      )
      .join("");

    $("#educationGrid").innerHTML = DATA.education
      .map(
        (ed) => `
        <div class="edu-card">
          <div class="edu-top">
            <h4>${esc(ed.degree)}</h4>
            <span class="edu-score">${esc(ed.score)}</span>
          </div>
          <div class="accent" style="font-size:0.9rem;font-weight:600;">${esc(ed.institution)}</div>
          <div class="muted small">${esc(ed.board)} · ${esc(ed.period)}</div>
        </div>`
      )
      .join("");

    renderSkills();

    $("#certList").innerHTML = DATA.certifications
      .map((c) => `<li><strong>${esc(c.name)}</strong><span>${esc(c.issuer)}</span></li>`)
      .join("");

    $("#langList").innerHTML = DATA.languages
      .map(
        (l) => `
        <div>
          <div class="lang-head"><strong>${esc(l.name)}</strong><span class="muted">${esc(l.level)}</span></div>
          <div class="lang-bar"><div class="lang-fill" style="width:${l.percent}%"></div></div>
        </div>`
      )
      .join("");

    $("#skillTabs").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-skill-tab]");
      if (!btn) return;
      currentSkillTab = btn.dataset.skillTab;
      $$("#skillTabs .chip-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderSkills();
    });
  }

  function renderSkills() {
    const items = DATA.skills[currentSkillTab] || [];
    $("#skillsGrid").innerHTML = items.map((s) => `<div class="skill-tile">${esc(s)}</div>`).join("");
  }

  // ================= PROJECTS RENDERING =================
  function renderProjects() {
    const filtered =
      currentProjFilter === "All"
        ? DATA.projects
        : DATA.projects.filter((p) => p.category === currentProjFilter);

    $("#projectsGrid").innerHTML = filtered
      .map(
        (p) => `
        <article class="project-card">
          <div class="project-meta">
            <span class="badge badge-purple">${esc(p.category)}</span>
            <span>${esc(p.period)}</span>
          </div>
          <h3>${esc(p.title)}</h3>
          <p class="muted small">${esc(p.description)}</p>
          <div class="tech-tags">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
          <div class="project-actions">
            ${p.repoUrl ? `<a href="${esc(p.repoUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-outline btn-sm">GitHub</a>` : ""}
            ${p.liveUrl ? `<a href="${esc(p.liveUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Live Demo</a>` : ""}
          </div>
        </article>`
      )
      .join("");
  }

  function bindProjects() {
    $("#projectFilters").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-proj-filter]");
      if (!btn) return;
      currentProjFilter = btn.dataset.projFilter;
      $$("#projectFilters .chip-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderProjects();
    });
  }

  // ================= DUAL PRINTABLE CV =================
  function renderCV() {
    const el = $("#cvPaper");
    if (currentCvTrack === "hr") {
      el.innerHTML = `
        <div class="cv-header">
          <div>
            <h2 class="cv-name">${esc(profile.name.toUpperCase())}</h2>
            <p class="cv-role-line">HR &amp; Payroll Specialist · HR Administrator</p>
          </div>
          <div class="cv-contact">
            <div>${esc(profile.location)}</div>
            <div>${esc(profile.phoneFormatted)}</div>
            <div><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></div>
            <div><a href="${esc(profile.linkedin)}" target="_blank" rel="noopener">LinkedIn Profile</a> · <a href="${esc(profile.portfolioUrl)}" target="_blank" rel="noopener">Portfolio</a></div>
          </div>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Summary</h3>
          <p>${esc(profile.summaryHR)}</p>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Core Skills</h3>
          <ul class="cv-two-col">
            ${DATA.skills.hr.concat(["Database Management", "Coding / Programming"]).map((s) => `<li>${esc(s)}</li>`).join("")}
          </ul>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Experience</h3>
          ${DATA.experience
            .map(
              (exp) => `
              <div class="cv-item">
                <div class="cv-item-head"><span>${esc(exp.role)}</span><span>${esc(exp.period)}</span></div>
                <div class="cv-item-sub">${esc(exp.company)}, ${esc(exp.location)}</div>
                <ul>${exp.highlights.map((h) => `<li>${esc(h)}</li>`).join("")}</ul>
              </div>`
            )
            .join("")}
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Education</h3>
          ${DATA.education
            .slice(0, 2)
            .map(
              (ed) => `
              <div class="cv-item">
                <div class="cv-item-head"><span>${esc(ed.degree)}</span><span>${esc(ed.period)}</span></div>
                <div class="cv-item-sub">${esc(ed.institution)}, ${esc(ed.location)} · ${esc(ed.score)}</div>
              </div>`
            )
            .join("")}
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Projects</h3>
          <ul style="padding-left:1.1rem;margin:0;">
            ${DATA.projects
              .map((p) => `<li style="margin-bottom:0.35rem;"><strong>${esc(p.title)}</strong> (${esc(p.tech.join(", "))}) — ${esc(p.description)}</li>`)
              .join("")}
          </ul>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Certifications &amp; Workshops</h3>
          <ul class="cv-two-col">
            ${DATA.certifications.map((c) => `<li>${esc(c.name)} (${esc(c.issuer)})</li>`).join("")}
          </ul>
        </div>

        <div class="cv-section" style="margin-bottom:0;">
          <h3 class="cv-section-title">Languages</h3>
          <p style="margin:0;">${DATA.languages.map((l) => `<strong>${esc(l.name)}:</strong> ${esc(l.level)}`).join(" &nbsp;|&nbsp; ")}</p>
        </div>
      `;
    } else {
      el.innerHTML = `
        <div class="cv-header">
          <div>
            <h2 class="cv-name">${esc(profile.name.toUpperCase())}</h2>
            <p class="cv-role-line">MCA Graduate · Full-Stack Developer &amp; ML Enthusiast</p>
          </div>
          <div class="cv-contact">
            <div>Adamas University, Kolkata (2024)</div>
            <div>${esc(profile.phoneFormatted)}</div>
            <div><a href="mailto:${esc(profile.email)}">${esc(profile.email)}</a></div>
            <div><a href="${esc(profile.github)}" target="_blank" rel="noopener">GitHub</a> · <a href="${esc(profile.linkedin)}" target="_blank" rel="noopener">LinkedIn</a></div>
            <div><a href="${esc(profile.portfolioUrl)}" target="_blank" rel="noopener">${esc(profile.portfolioUrl)}</a></div>
          </div>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Objective</h3>
          <p>${esc(profile.summaryTech)}</p>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Academic Details</h3>
          <table class="cv-table">
            <thead>
              <tr><th>Course</th><th>Institute / College</th><th>Board / University</th><th>Score</th><th>Year</th></tr>
            </thead>
            <tbody>
              ${DATA.education
                .map(
                  (ed) => `<tr><td><strong>${esc(ed.degree)}</strong></td><td>${esc(ed.institution)}</td><td>${esc(ed.board)}</td><td>${esc(ed.score)}</td><td>${esc(ed.year)}</td></tr>`
                )
                .join("")}
            </tbody>
          </table>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Technical Proficiency</h3>
          <p style="margin:0;"><strong>Languages &amp; Stack:</strong> ${esc(DATA.skills.tech.join(", "))}</p>
          <p style="margin:0.25rem 0 0;"><strong>Tools &amp; Platforms:</strong> ${esc(DATA.skills.tools.join(", "))}</p>
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Projects</h3>
          ${DATA.projects
            .map(
              (p) => `
              <div class="cv-item">
                <div class="cv-item-head"><span>${esc(p.title)}</span><span>${esc(p.period)}</span></div>
                <div class="cv-item-sub">${esc(p.tech.join(", "))} ${p.liveUrl ? `· ${esc(p.liveUrl)}` : ""} ${p.repoUrl ? `· ${esc(p.repoUrl)}` : ""}</div>
                <p style="margin:0;font-size:0.86rem;">${esc(p.description)}</p>
              </div>`
            )
            .join("")}
        </div>

        <div class="cv-section">
          <h3 class="cv-section-title">Certifications &amp; Workshops</h3>
          <table class="cv-table">
            <thead><tr><th>Certification / Workshop</th><th>Certifying Authority</th></tr></thead>
            <tbody>
              ${DATA.certifications.map((c) => `<tr><td>${esc(c.name)}</td><td>${esc(c.issuer)}</td></tr>`).join("")}
            </tbody>
          </table>
        </div>

        <div class="cv-section" style="margin-bottom:0;">
          <h3 class="cv-section-title">Languages Known</h3>
          <p style="margin:0;">${DATA.languages.map((l) => `<strong>${esc(l.name)}:</strong> ${esc(l.level)}`).join(" &nbsp;|&nbsp; ")}</p>
        </div>
      `;
    }
  }

  function bindCV() {
    $("#cvSwitcher").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-cv-track]");
      if (!btn) return;
      currentCvTrack = btn.dataset.cvTrack;
      $$("#cvSwitcher .chip-tab").forEach((b) => b.classList.toggle("active", b === btn));
      renderCV();
    });

    $("#printCvBtn").addEventListener("click", () => {
      showToast(`Opening print dialog for ${currentCvTrack === "hr" ? "HR & Payroll CV" : "Tech / MCA Developer CV"}...`);
      setTimeout(() => window.print(), 200);
    });
  }

  // ================= EMAIL DRAFT BUILDER =================
  function buildCoverEmail(job) {
    const isHR = job.cvTrack === "hr";
    const subject = `Application for ${job.title} – ${profile.name}`;
    const body = isHR
      ? `Dear Hiring Team at ${job.company},

I hope this email finds you well. I am writing to express my strong interest in the ${job.title} position${job.location ? ` (${job.location})` : ""} at ${job.company}.

Currently, I work as an ${profile.currentRole} at ${profile.currentCompany}, where I manage employee records, verify attendance and timecards for timely payroll processing, and ensure compliance with labour laws and internal HR policies. Along with this hands-on experience, I hold an MCA (7.93 CGPA) and BCA (9.23 CGPA), giving me strong analytical, database, and Advanced Excel capabilities.

Key Details:
• Total Experience: ${profile.experienceYears} (${profile.currentRole})
• Current Location: ${profile.currentWorkLocation} (Home: ${profile.location})
• Notice Period: ${profile.noticePeriod}
• Expected CTC: ${profile.expectedCTC}

I have attached my updated HR & Payroll CV for your review. You can also view my portfolio here: ${profile.portfolioUrl}

I would welcome the opportunity to discuss how my skills can contribute to your team. Thank you for your time and consideration.

Warm regards,
${profile.name}
${profile.phoneFormatted}
${profile.email}
LinkedIn: ${profile.linkedin}`
      : `Dear Hiring Team at ${job.company},

I hope you are doing well. I am excited to apply for the ${job.title} role${job.location ? ` (${job.location})` : ""} at ${job.company}.

I hold a Master of Computer Application (MCA) from Adamas University (2024) and a BCA (9.23 CGPA), with hands-on experience in React.js, Next.js, Node.js, Express.js, Python, and Machine Learning (CNN, TensorFlow, Scikit-learn). Some of my featured projects include Smart Classroom (virtual learning platform), Leaf Health Identification using CNN, and Codeverse.

Key Details:
• Current Role: ${profile.currentRole} at ${profile.currentCompany}
• Notice Period: ${profile.noticePeriod}
• Expected CTC: ${profile.expectedCTC}
• GitHub: ${profile.github}
• Portfolio: ${profile.portfolioUrl}

I have attached my updated CV for your kind consideration. Looking forward to hearing from you.

Best regards,
${profile.name}
${profile.phoneFormatted}
${profile.email}
LinkedIn: ${profile.linkedin}`;

    return { subject, body };
  }

  function getGmailDraftUrl(to, subject, body) {
    return `https://mail.google.com/mail/?view=cm&fs=1&to=${encodeURIComponent(to || "")}&su=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  function getMailtoUrl(to, subject, body) {
    return `mailto:${encodeURIComponent(to || "")}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  }

  // ================= AUTO-FILL BOOKMARKLET =================
  function buildBookmarkletCode() {
    const payload = {
      name: profile.name,
      first: profile.name.split(" ")[0] || "Soumen",
      last: profile.name.split(" ").slice(1).join(" ") || "Jana",
      email: profile.email,
      phone: profile.phone,
      location: profile.currentWorkLocation || profile.location,
      home: profile.location,
      company: profile.currentCompany,
      role: profile.currentRole,
      notice: profile.noticePeriod,
      ctc: profile.expectedCTC,
      linkedin: profile.linkedin,
      github: profile.github,
      portfolio: profile.portfolioUrl,
      summary: profile.summaryHR
    };

    const fn = `(function(){const d=${JSON.stringify(payload)};const set=(el,v)=>{if(!v||el.readOnly||el.disabled)return;const proto=el.tagName==='TEXTAREA'?HTMLTextAreaElement.prototype:HTMLInputElement.prototype;const setter=Object.getOwnPropertyDescriptor(proto,'value')?.set;if(setter)setter.call(el,v);else el.value=v;el.dispatchEvent(new Event('input',{bubbles:true}));el.dispatchEvent(new Event('change',{bubbles:true}));};let n=0;const rules=[[/first.?name|fname/i,d.first],[/last.?name|lname|surname/i,d.last],[/full.?name|^name$|candidate.?name|applicant/i,d.name],[/email|e-mail/i,d.email],[/phone|mobile|contact.?no|tel/i,d.phone],[/linkedin/i,d.linkedin],[/github/i,d.github],[/portfolio|website|personal.?url/i,d.portfolio],[/company|employer|organization/i,d.company],[/designation|current.?role|job.?title|position/i,d.role],[/notice/i,d.notice],[/ctc|salary|compensation/i,d.ctc],[/location|city|address/i,d.location],[/cover|summary|about|why.?should|message|pitch/i,d.summary]];document.querySelectorAll('input,textarea').forEach(el=>{const t=(el.type||'text').toLowerCase();if(['hidden','submit','button','checkbox','radio','file','password'].includes(t))return;const lbl=el.id?document.querySelector('label[for="'+CSS.escape(el.id)+'"]')?.innerText:'';const key=[el.name,el.id,el.placeholder,el.getAttribute('aria-label'),lbl].filter(Boolean).join(' ');for(const [rx,val] of rules){if(rx.test(key)){set(el,val);n++;break;}}});alert('Soumen Auto-Fill completed: '+n+' field(s) filled!');})();`;

    return `javascript:${fn}`;
  }

  function updateBookmarklet() {
    const code = buildBookmarkletCode();
    const link = $("#bookmarkletLink");
    if (link) link.setAttribute("href", code);
  }

  // ================= JOB PORTAL RENDERING =================
  function renderPortalStats() {
    const count = (st) => jobs.filter((j) => j.status === st).length;
    const hrCount = jobs.filter((j) => j.cvTrack === "hr").length;
    const techCount = jobs.filter((j) => j.cvTrack === "tech").length;
    $("#portalStats").innerHTML = `
      <div class="pstat-card"><strong>${jobs.length}</strong><span>Total Jobs</span></div>
      <div class="pstat-card"><strong style="color:var(--success)">${hrCount}</strong><span>HR &amp; Payroll</span></div>
      <div class="pstat-card"><strong style="color:var(--warning)">${techCount}</strong><span>Tech &amp; Data</span></div>
      <div class="pstat-card"><strong style="color:var(--info)">${count("Draft Ready")}</strong><span>Draft Ready</span></div>
      <div class="pstat-card"><strong style="color:var(--accent)">${count("Applied")}</strong><span>Applied</span></div>
      <div class="pstat-card"><strong style="color:#fb923c">${count("Interview")}</strong><span>Interviews</span></div>
    `;
  }

  function matchCity(loc = "", city) {
    const l = loc.toLowerCase();
    if (city === "all") return true;
    if (city === "ncr") return /delhi|noida|gurugram|gurgaon|ncr/.test(l);
    return l.includes(city);
  }

  function getFilteredJobs() {
    const q = ($("#jobSearch").value || "").trim().toLowerCase();
    const source = $("#jobSourceFilter") ? $("#jobSourceFilter").value : "all";
    const mode = $("#jobModeFilter").value;
    const track = $("#jobTrackFilter").value;
    const city = $("#jobCityFilter") ? $("#jobCityFilter").value : "all";
    const status = $("#jobStatusFilter").value;
    return jobs.filter((j) => {
      if (source !== "all" && !(j.source || "").toLowerCase().includes(source.toLowerCase())) return false;
      if (mode !== "all" && j.mode !== mode) return false;
      if (track !== "all" && j.cvTrack !== track) return false;
      if (!matchCity(j.location, city)) return false;
      if (status !== "all" && j.status !== status) return false;
      if (q) {
        const hay = `${j.title} ${j.company} ${j.location} ${j.notes} ${j.hrEmail} ${j.source || ""}`.toLowerCase();
        if (!hay.includes(q)) return false;
      }
      return true;
    });
  }

  function renderJobs() {
    renderPortalStats();
    const list = getFilteredJobs();
    const countBar = $("#jobsCountBar");
    if (countBar) {
      const emailCount = list.filter((j) => j.mode === "email").length;
      countBar.textContent = `Showing ${list.length} of ${jobs.length} jobs (${emailCount} direct HR email · ${list.length - emailCount} portal / form apply)`;
    }

    if (!list.length) {
      $("#jobsGrid").innerHTML = `
        <div class="empty-state">
          <h3>No matching jobs found</h3>
          <p class="muted">Try clearing filters or click <strong>+ Add New Job</strong> to save any HR email or form-fill opening.</p>
        </div>`;
      return;
    }

    const statuses = ["Saved", "Draft Ready", "Applied", "Interview", "Rejected"];

    if (jobViewMode === "table") {
      $("#jobsGrid").innerHTML = `
        <div class="jobs-table-wrap">
          <table class="jobs-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Role &amp; Company</th>
                <th>Location</th>
                <th>Track / Mode</th>
                <th>Salary</th>
                <th>Status</th>
                <th>1-Click Action</th>
              </tr>
            </thead>
            <tbody>
              ${list
                .map((j, idx) => {
                  const isEmail = j.mode === "email";
                  return `
                  <tr>
                    <td class="muted">${idx + 1}</td>
                    <td>
                      <strong style="color:#fff;">${esc(j.title)}</strong>
                      <div class="accent" style="font-size:0.8rem;">${esc(j.company)} ${j.source ? `<span class="muted">· ${esc(j.source)}</span>` : ""}</div>
                    </td>
                    <td class="muted">${esc(j.location || "—")}</td>
                    <td>
                      <div class="job-badges">
                        <span class="badge ${j.cvTrack === "hr" ? "badge-green" : "badge-amber"}">${j.cvTrack === "hr" ? "HR" : "Tech"}</span>
                        <span class="badge ${isEmail ? "badge-blue" : "badge-purple"}">${isEmail ? "Email" : "Form"}</span>
                      </div>
                    </td>
                    <td class="muted">${esc(j.salary || "—")}</td>
                    <td>
                      <select class="status-select" data-action="change-status" data-id="${esc(j.id)}">
                        ${statuses.map((st) => `<option value="${st}" ${j.status === st ? "selected" : ""}>${st}</option>`).join("")}
                      </select>
                    </td>
                    <td>
                      <div style="display:flex;gap:0.35rem;flex-wrap:nowrap;">
                        ${
                          isEmail
                            ? `<button class="btn btn-primary btn-sm" data-action="gmail-draft" data-id="${esc(j.id)}">Gmail Draft</button>`
                            : `<button class="btn btn-primary btn-sm" data-action="autofill-apply" data-id="${esc(j.id)}">Apply</button>`
                        }
                        <button class="btn btn-ghost btn-sm" data-action="edit-job" data-id="${esc(j.id)}">Edit</button>
                      </div>
                    </td>
                  </tr>`;
                })
                .join("")}
            </tbody>
          </table>
        </div>`;
      return;
    }

    $("#jobsGrid").innerHTML = list
      .map((j) => {
        const isEmail = j.mode === "email";
        const modeBadge = isEmail
          ? `<span class="badge badge-blue">✉️ Email CV</span>`
          : `<span class="badge badge-purple">📝 Form / Portal</span>`;
        const trackBadge =
          j.cvTrack === "hr"
            ? `<span class="badge badge-green">HR CV</span>`
            : `<span class="badge badge-amber">Tech CV</span>`;
        const sourceClass = j.source === "LinkedIn" ? "badge-source-li" : "badge-source";
        const sourceBadge = j.source ? `<span class="badge ${sourceClass}">${esc(j.source)}</span>` : "";

        return `
        <article class="job-card" data-job-id="${esc(j.id)}">
          <div class="job-top">
            <div>
              <h3 class="job-title">${esc(j.title)}</h3>
              <div class="job-company">${esc(j.company)}</div>
            </div>
            ${j.isSample ? `<span class="badge badge-amber" title="Editable sample listing">Sample</span>` : sourceBadge}
          </div>

          <div class="job-badges">${modeBadge}${trackBadge}</div>

          <div class="job-details">
            ${j.location ? `<div>📍 ${esc(j.location)}</div>` : ""}
            ${j.salary ? `<div>💰 ${esc(j.salary)}</div>` : ""}
            ${isEmail && j.hrEmail ? `<div>📧 ${esc(j.hrEmail)}</div>` : ""}
            ${!isEmail && j.applyUrl ? `<div>🔗 ${esc(j.applyUrl === "#demo-apply-form" ? "Built-in Test Form" : "Verified Apply / Listing Link")}</div>` : ""}
          </div>

          ${j.notes ? `<div class="job-notes">${esc(j.notes)}</div>` : ""}

          <div class="job-apply-row">
            ${
              isEmail
                ? `<button class="btn btn-primary btn-sm" data-action="gmail-draft" data-id="${esc(j.id)}">⚡ 1-Click Gmail Draft</button>
                   <button class="btn btn-outline btn-sm" data-action="preview-email" data-id="${esc(j.id)}">Preview / Copy</button>`
                : `<button class="btn btn-primary btn-sm" data-action="autofill-apply" data-id="${esc(j.id)}">⚡ Open &amp; Auto-Fill</button>
                   <button class="btn btn-outline btn-sm" data-action="preview-kit" data-id="${esc(j.id)}">Copy Kit</button>`
            }
          </div>

          <div class="job-footer-row">
            <select class="status-select" data-action="change-status" data-id="${esc(j.id)}" aria-label="Application status">
              ${statuses.map((st) => `<option value="${st}" ${j.status === st ? "selected" : ""}>${st}</option>`).join("")}
            </select>
            <div style="display:flex;gap:0.4rem;">
              <button class="btn btn-ghost btn-sm" data-action="edit-job" data-id="${esc(j.id)}">Edit</button>
              <button class="btn btn-danger btn-sm" data-action="delete-job" data-id="${esc(j.id)}">Delete</button>
            </div>
          </div>
        </article>`;
      })
      .join("");
  }

  function showEmailKit(job) {
    const { subject, body } = buildCoverEmail(job);
    const gmailUrl = getGmailDraftUrl(job.hrEmail, subject, body);
    const mailtoUrl = getMailtoUrl(job.hrEmail, subject, body);
    $("#applyKitTitle").textContent = `Email Draft — ${job.title} @ ${job.company}`;
    $("#applyKitBody").innerHTML = `
      <p class="muted small">Attach your <strong>${job.cvTrack === "hr" ? "HR & Payroll CV" : "Tech / MCA Developer CV"}</strong> (downloadable from the <em>Resume / CV</em> tab) after Gmail opens your draft.</p>
      <div class="kit-field-list">
        <div class="kit-field"><div><strong>To (HR Email)</strong><span>${esc(job.hrEmail || "Not set — add HR email in Edit")}</span></div><button class="btn btn-outline btn-sm" data-copy="${esc(job.hrEmail || "")}">Copy</button></div>
        <div class="kit-field"><div><strong>Subject</strong><span>${esc(subject)}</span></div><button class="btn btn-outline btn-sm" data-copy="${esc(subject)}">Copy</button></div>
      </div>
      <div class="email-preview-box">${esc(body)}</div>
      <div class="modal-actions">
        <button class="btn btn-outline btn-sm" id="copyFullBodyBtn">Copy Email Body</button>
        <a href="${esc(mailtoUrl)}" class="btn btn-outline btn-sm">Open Mail App</a>
        <a href="${esc(gmailUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Gmail Draft ↗</a>
      </div>
    `;
    $("#copyFullBodyBtn").onclick = () => copyText(body, "Email body copied!");
    $$("#applyKitBody [data-copy]").forEach((b) => {
      b.onclick = () => copyText(b.dataset.copy, "Copied to clipboard!");
    });
    openModal("applyKitModal");
  }

  function showAutoFillKit(job) {
    const { body } = buildCoverEmail(job);
    const fields = [
      ["Full Name", profile.name],
      ["Email", profile.email],
      ["Phone", profile.phone],
      ["Location", profile.currentWorkLocation],
      ["Home Address", profile.location],
      ["Current Company", profile.currentCompany],
      ["Current Role", profile.currentRole],
      ["Notice Period", profile.noticePeriod],
      ["Expected CTC", profile.expectedCTC],
      ["LinkedIn", profile.linkedin],
      ["GitHub", profile.github],
      ["Portfolio", profile.portfolioUrl],
      ["Cover Note", body]
    ];
    $("#applyKitTitle").textContent = `Auto-Fill Copy Kit — ${job.title}`;
    $("#applyKitBody").innerHTML = `
      <p class="muted small">Open the form and click your <strong>⚡ Soumen Auto-Fill</strong> bookmarklet — or copy any field below with 1 click.</p>
      <div class="kit-field-list">
        ${fields
          .map(
            ([label, val], i) => `
          <div class="kit-field">
            <div style="min-width:0;"><strong>${esc(label)}</strong><span style="${label === "Cover Note" ? "display:-webkit-box;-webkit-line-clamp:2;-webkit-box-orient:vertical;overflow:hidden;" : ""}">${esc(val)}</span></div>
            <button class="btn btn-outline btn-sm" data-kit-idx="${i}">Copy</button>
          </div>`
          )
          .join("")}
      </div>
      <div class="modal-actions">
        ${
          job.applyUrl && job.applyUrl !== "#demo-apply-form"
            ? `<a href="${esc(job.applyUrl)}" target="_blank" rel="noopener noreferrer" class="btn btn-primary btn-sm">Open Application Form ↗</a>`
            : `<button class="btn btn-primary btn-sm" id="openDemoFromKit">Open &amp; Auto-Fill Demo Form</button>`
        }
      </div>
    `;
    $$("#applyKitBody [data-kit-idx]").forEach((b) => {
      b.onclick = () => copyText(fields[Number(b.dataset.kitIdx)][1], `${fields[Number(b.dataset.kitIdx)][0]} copied!`);
    });
    const demoBtn = $("#openDemoFromKit");
    if (demoBtn) {
      demoBtn.onclick = () => {
        closeModal("applyKitModal");
        openModal("demoFormModal");
        fillDemoForm(job);
      };
    }
    openModal("applyKitModal");
  }

  function fillDemoForm(job = null) {
    const form = $("#demoApplyForm");
    const pitch = job ? buildCoverEmail(job).body : profile.summaryHR;
    form.full_name.value = profile.name;
    form.email.value = profile.email;
    form.phone.value = profile.phoneFormatted;
    form.location.value = profile.currentWorkLocation;
    form.current_company.value = profile.currentCompany;
    form.current_role.value = profile.currentRole;
    form.notice_period.value = profile.noticePeriod;
    form.expected_ctc.value = profile.expectedCTC;
    form.linkedin.value = profile.linkedin;
    form.portfolio.value = profile.portfolioUrl;
    form.cover_letter.value = pitch;
    showToast("⚡ All 11 form fields auto-filled in 1 click!");
  }

  function openJobForm(job = null) {
    $("#jobModalTitle").textContent = job ? "Edit Job" : "Add New Job";
    $("#jobId").value = job ? job.id : "";
    $("#jobTitleInput").value = job ? job.title : "";
    $("#jobCompanyInput").value = job ? job.company : "";
    $("#jobLocationInput").value = job ? job.location || "" : "";
    $("#jobSalaryInput").value = job ? job.salary || "" : "";
    $("#jobModeInput").value = job ? job.mode : "email";
    $("#jobTrackInput").value = job ? job.cvTrack : "hr";
    $("#jobHrEmailInput").value = job ? job.hrEmail || "" : "";
    $("#jobApplyUrlInput").value = job ? job.applyUrl || "" : "";
    $("#jobNotesInput").value = job ? job.notes || "" : "";
    syncJobModeFields();
    openModal("jobModal");
  }

  function syncJobModeFields() {
    const isEmail = $("#jobModeInput").value === "email";
    $("#hrEmailField").style.display = isEmail ? "flex" : "none";
    $("#applyUrlField").style.display = isEmail ? "none" : "flex";
  }

  function openProfileModal() {
    $("#pfName").value = profile.name;
    $("#pfEmail").value = profile.email;
    $("#pfPhone").value = profile.phone;
    $("#pfLocation").value = profile.location;
    $("#pfWorkCity").value = profile.currentWorkLocation;
    $("#pfCompany").value = profile.currentCompany;
    $("#pfRole").value = profile.currentRole;
    $("#pfNotice").value = profile.noticePeriod;
    $("#pfCtc").value = profile.expectedCTC;
    $("#pfExp").value = profile.experienceYears;
    $("#pfLinkedin").value = profile.linkedin;
    $("#pfGithub").value = profile.github;
    $("#pfPortfolio").value = profile.portfolioUrl;
    $("#pfSummaryHR").value = profile.summaryHR;
    $("#pfSummaryTech").value = profile.summaryTech;
    openModal("profileModal");
  }

  function bindPortal() {
    updateBookmarklet();

    $("#copyBookmarkletBtn").addEventListener("click", () => {
      copyText(buildBookmarkletCode(), "Bookmarklet script copied! Paste it as a bookmark URL.");
    });

    $("#bookmarkletLink").addEventListener("click", (e) => {
      e.preventDefault();
      showToast("Drag this button to your Bookmarks Bar (or click 'Copy Script').");
    });

    $("#openAddJobBtn").addEventListener("click", () => openJobForm());
    $("#openProfileModalBtn").addEventListener("click", openProfileModal);
    $("#openDemoFormBtn").addEventListener("click", () => openModal("demoFormModal"));
    $("#jobModeInput").addEventListener("change", syncJobModeFields);

    $("#runDemoAutofillBtn").addEventListener("click", () => fillDemoForm());
    $("#clearDemoFormBtn").addEventListener("click", () => {
      $("#demoApplyForm").reset();
      showToast("Demo form cleared.");
    });
    $("#demoApplyForm").addEventListener("submit", (e) => {
      e.preventDefault();
      showToast("Demo submission simulated! (Nothing was sent externally.)");
      closeModal("demoFormModal");
    });

    $("#jobForm").addEventListener("submit", (e) => {
      e.preventDefault();
      const id = $("#jobId").value;
      const entry = {
        id: id || `job-${Date.now()}`,
        title: $("#jobTitleInput").value.trim(),
        company: $("#jobCompanyInput").value.trim(),
        location: $("#jobLocationInput").value.trim(),
        salary: $("#jobSalaryInput").value.trim(),
        mode: $("#jobModeInput").value,
        cvTrack: $("#jobTrackInput").value,
        hrEmail: $("#jobHrEmailInput").value.trim(),
        applyUrl: $("#jobApplyUrlInput").value.trim(),
        notes: $("#jobNotesInput").value.trim(),
        status: id ? (jobs.find((j) => j.id === id)?.status || "Saved") : "Saved",
        dateAdded: new Date().toISOString().slice(0, 10),
        isSample: false
      };

      if (id) {
        jobs = jobs.map((j) => (j.id === id ? entry : j));
        showToast("Job updated!");
      } else {
        jobs.unshift(entry);
        showToast("Job added to your portal!");
      }
      saveJobs();
      renderJobs();
      closeModal("jobModal");
    });

    $("#profileForm").addEventListener("submit", (e) => {
      e.preventDefault();
      profile = {
        ...profile,
        name: $("#pfName").value.trim(),
        email: $("#pfEmail").value.trim(),
        phone: $("#pfPhone").value.trim(),
        phoneFormatted: $("#pfPhone").value.trim().startsWith("+")
          ? $("#pfPhone").value.trim()
          : `+91 ${$("#pfPhone").value.trim()}`,
        location: $("#pfLocation").value.trim(),
        currentWorkLocation: $("#pfWorkCity").value.trim(),
        currentCompany: $("#pfCompany").value.trim(),
        currentRole: $("#pfRole").value.trim(),
        noticePeriod: $("#pfNotice").value.trim(),
        expectedCTC: $("#pfCtc").value.trim(),
        experienceYears: $("#pfExp").value.trim(),
        linkedin: $("#pfLinkedin").value.trim(),
        github: $("#pfGithub").value.trim(),
        portfolioUrl: $("#pfPortfolio").value.trim(),
        summaryHR: $("#pfSummaryHR").value.trim(),
        summaryTech: $("#pfSummaryTech").value.trim()
      };
      saveProfile();
      updateBookmarklet();
      renderCV();
      renderSocials();
      showToast("Profile saved & Auto-Fill bookmarklet updated!");
      closeModal("profileModal");
    });

    $("#resetProfileBtn").addEventListener("click", () => {
      profile = { ...DATA.profile };
      saveProfile();
      updateBookmarklet();
      openProfileModal();
      renderCV();
      showToast("Profile reset to defaults from your CVs.");
    });

    ["#jobSearch", "#jobSourceFilter", "#jobModeFilter", "#jobTrackFilter", "#jobCityFilter", "#jobStatusFilter"].forEach((sel) => {
      const el = $(sel);
      if (el) {
        el.addEventListener("input", renderJobs);
        el.addEventListener("change", renderJobs);
      }
    });

    const toggleViewBtn = $("#toggleViewModeBtn");
    if (toggleViewBtn) {
      toggleViewBtn.addEventListener("click", () => {
        jobViewMode = jobViewMode === "cards" ? "table" : "cards";
        toggleViewBtn.textContent = jobViewMode === "cards" ? "Table View" : "Card View";
        renderJobs();
      });
    }

    const reloadBtn = $("#reloadJobsBtn");
    if (reloadBtn) {
      reloadBtn.addEventListener("click", () => {
        const total = VERIFIED_JOBS.length || DATA.starterJobs.length;
        if (confirm(`Reload all ${total} verified jobs? (Your statuses will reset unless you exported a JSON backup first.)`)) {
          jobs = (VERIFIED_JOBS.length ? VERIFIED_JOBS : DATA.starterJobs).map((j) => ({ ...j }));
          saveJobs();
          renderJobs();
          showToast(`Reloaded ${total} verified jobs!`);
        }
      });
    }

    $("#jobsGrid").addEventListener("click", (e) => {
      const btn = e.target.closest("[data-action]");
      if (!btn || btn.tagName === "SELECT") return;
      const job = jobs.find((j) => j.id === btn.dataset.id);
      if (!job) return;
      const action = btn.dataset.action;

      if (action === "gmail-draft") {
        const { subject, body } = buildCoverEmail(job);
        const url = getGmailDraftUrl(job.hrEmail, subject, body);
        job.status = "Draft Ready";
        saveJobs();
        renderJobs();
        window.open(url, "_blank", "noopener,noreferrer");
        showToast("Gmail draft opened! Attach your CV PDF & hit Send.");
      } else if (action === "preview-email") {
        showEmailKit(job);
      } else if (action === "autofill-apply") {
        if (job.applyUrl === "#demo-apply-form") {
          openModal("demoFormModal");
          fillDemoForm(job);
        } else {
          if (job.applyUrl) window.open(job.applyUrl, "_blank", "noopener,noreferrer");
          showAutoFillKit(job);
        }
      } else if (action === "preview-kit") {
        showAutoFillKit(job);
      } else if (action === "edit-job") {
        openJobForm(job);
      } else if (action === "delete-job") {
        if (confirm(`Delete "${job.title}" at ${job.company}?`)) {
          jobs = jobs.filter((j) => j.id !== job.id);
          saveJobs();
          renderJobs();
          showToast("Job removed.");
        }
      }
    });

    $("#jobsGrid").addEventListener("change", (e) => {
      const sel = e.target.closest('[data-action="change-status"]');
      if (!sel) return;
      const job = jobs.find((j) => j.id === sel.dataset.id);
      if (!job) return;
      job.status = sel.value;
      saveJobs();
      renderPortalStats();
      showToast(`Status updated to ${job.status}`);
    });

    $("#exportDataBtn").addEventListener("click", () => {
      const blob = new Blob([JSON.stringify({ profile, jobs }, null, 2)], { type: "application/json" });
      const a = document.createElement("a");
      a.href = URL.createObjectURL(blob);
      a.download = `soumen-job-portal-backup-${new Date().toISOString().slice(0, 10)}.json`;
      a.click();
      URL.revokeObjectURL(a.href);
      showToast("Backup JSON downloaded!");
    });

    $("#importDataInput").addEventListener("change", (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      const reader = new FileReader();
      reader.onload = () => {
        try {
          const parsed = JSON.parse(String(reader.result));
          if (Array.isArray(parsed.jobs)) jobs = parsed.jobs;
          if (parsed.profile && typeof parsed.profile === "object") profile = { ...DATA.profile, ...parsed.profile };
          saveJobs();
          saveProfile();
          updateBookmarklet();
          renderCV();
          renderJobs();
          showToast("Backup imported successfully!");
        } catch (_) {
          showToast("Invalid JSON backup file.");
        }
      };
      reader.readAsText(file);
      e.target.value = "";
    });
  }

  // ================= THEME TOGGLE (DARK / LIGHT) =================
  function applyTheme(theme) {
    const mode = theme === "light" ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", mode);
    const icon = $("#themeIcon");
    const label = $("#themeLabel");
    const btn = $("#themeToggle");
    if (icon) icon.textContent = mode === "light" ? "🌙" : "☀️";
    if (label) label.textContent = mode === "light" ? "Dark" : "Light";
    if (btn) btn.setAttribute("aria-label", mode === "light" ? "Switch to dark mode" : "Switch to light mode");
  }

  function initTheme() {
    let saved = "dark";
    try {
      saved = localStorage.getItem(STORAGE_THEME_KEY) || "dark";
    } catch (_) {}
    applyTheme(saved);
    const btn = $("#themeToggle");
    if (btn) {
      btn.addEventListener("click", () => {
        const next = document.documentElement.getAttribute("data-theme") === "light" ? "dark" : "light";
        applyTheme(next);
        try { localStorage.setItem(STORAGE_THEME_KEY, next); } catch (_) {}
        showToast(next === "light" ? "☀️ Light mode enabled" : "🌙 Dark mode enabled");
      });
    }
  }

  // ================= INIT =================
  initTheme();
  initStarfield();
  initTypewriter();
  renderSocials();
  renderAbout();
  renderProjects();
  bindProjects();
  renderCV();
  bindCV();
  renderJobs();
  bindPortal();
  bindNav();
})();
