const portfolioData = {
  // Conteúdo placeholder centralizado para facilitar edição futura
  experiences: [
    {
      role: "Desenvolvedor(a) Full Stack Sênior",
      company: "EMPRESA ALFA TECH",
      period: "Jan 2023 - Atual",
      location: "Remoto - Brasil",
      highlights: [
        "Reduzi tempo de carregamento em +38% com otimizações de frontend e cache inteligente.",
        "Liderei modernização de APIs, diminuindo falhas críticas em 45%.",
        "Implementei pipeline CI/CD que acelerou deploys em 60%.",
        "Estruturei design system reutilizável, reduzindo retrabalho em 30%."
      ],
      details: [
        "Coordenação técnica com times de produto, design e dados em squads multidisciplinares.",
        "Definição de padrões de observabilidade com métricas, logs e alertas para SLOs críticos.",
        "Mentoria de pessoas juniores com trilhas de evolução técnica e revisão de arquitetura."
      ]
    },
    {
      role: "Engenheiro(a) de Software",
      company: "EMPRESA BETA DIGITAL",
      period: "Fev 2020 - Dez 2022",
      location: "São Paulo - SP",
      highlights: [
        "Desenvolvi módulo de autenticação que suportou +120 mil usuários ativos.",
        "Refatorei serviços legados, reduzindo custos de infraestrutura em 22%.",
        "Automatizei testes de regressão e aumentei cobertura para 84%.",
        "Implementei dashboards operacionais que diminuíram tempo de diagnóstico em 50%."
      ],
      details: [
        "Migração progressiva de monólito para serviços desacoplados com versionamento de contratos.",
        "Padronização de code review e documentação técnica para reduzir inconsistências de entrega.",
        "Apoio a entrevistas técnicas e planejamento de crescimento do time de engenharia."
      ]
    },
    {
      role: "Desenvolvedor(a) Frontend",
      company: "EMPRESA GAMMA STUDIO",
      period: "Mar 2018 - Jan 2020",
      location: "Rio de Janeiro - RJ",
      highlights: [
        "Aumentei conversão em 27% com melhorias de UX e jornadas de onboarding.",
        "Reduzi bugs visuais em produção em 40% com padronização de componentes.",
        "Otimizei SEO técnico e elevou tráfego orgânico em 33%.",
        "Entreguei interface mobile-first que melhorou retenção em 18%."
      ],
      details: [
        "Colaboração direta com equipe de marketing para experimentos A/B e análise de funil.",
        "Criação de bibliotecas internas de UI com foco em acessibilidade e consistência visual.",
        "Monitoramento contínuo de performance web com metas de Core Web Vitals."
      ]
    }
  ],
  projects: [
    {
      title: "Neon Commerce",
      category: "front",
      description: "Dashboard de e-commerce com visual sci-fi e análises em tempo real.",
      stack: ["HTML", "CSS", "JavaScript", "Charts"],
      demo: "https://demo.exemplo.com/neon-commerce",
      repo: "https://github.com/SEU_USUARIO/neon-commerce"
    },
    {
      title: "API Orbit Gateway",
      category: "back",
      description: "Gateway de APIs com autenticação, rate limit e observabilidade centralizada.",
      stack: ["Node.js", "Express", "PostgreSQL", "Docker"],
      demo: "https://demo.exemplo.com/orbit-gateway",
      repo: "https://github.com/SEU_USUARIO/orbit-gateway"
    },
    {
      title: "Pulse Mobile",
      category: "mobile",
      description: "Aplicativo para gestão de tarefas com notificações inteligentes e offline mode.",
      stack: ["React Native", "TypeScript", "Firebase"],
      demo: "https://demo.exemplo.com/pulse-mobile",
      repo: "https://github.com/SEU_USUARIO/pulse-mobile"
    },
    {
      title: "Data Radar",
      category: "data",
      description: "Pipeline de dados e visualização de métricas com insights acionáveis.",
      stack: ["Python", "Pandas", "SQL", "Power BI"],
      demo: "https://demo.exemplo.com/data-radar",
      repo: "https://github.com/SEU_USUARIO/data-radar"
    },
    {
      title: "Cyber UI Kit",
      category: "design",
      description: "Sistema de design com componentes acessíveis e tokens escaláveis.",
      stack: ["Figma", "Design Tokens", "A11y"],
      demo: "https://demo.exemplo.com/cyber-ui-kit",
      repo: "https://github.com/SEU_USUARIO/cyber-ui-kit"
    },
    {
      title: "Ops Vision",
      category: "back",
      description: "Plataforma de monitoramento com alertas e SLA para operações críticas.",
      stack: ["TypeScript", "Kafka", "Redis", "Kubernetes"],
      demo: "https://demo.exemplo.com/ops-vision",
      repo: "https://github.com/SEU_USUARIO/ops-vision"
    }
  ],
  skills: {
    technical: [
      { name: "JavaScript", level: 95 },
      { name: "TypeScript", level: 90 },
      { name: "Node.js", level: 88 },
      { name: "React", level: 86 },
      { name: "HTML5", level: 94 },
      { name: "CSS3", level: 90 },
      { name: "SQL", level: 82 },
      { name: "APIs REST", level: 89 },
      { name: "Testes Automatizados", level: 80 },
      { name: "Cloud", level: 78 }
    ],
    tools: [
      "Git/GitHub",
      "Docker",
      "Figma",
      "Postman",
      "Jira",
      "Notion"
    ],
    soft: [
      "Comunicação clara",
      "Pensamento analítico",
      "Liderança técnica",
      "Colaboração",
      "Gestão de tempo",
      "Aprendizado contínuo"
    ]
  },
  education: [
    {
      course: "Bacharelado em Ciência da Computação",
      institution: "UNIVERSIDADE EXEMPLO",
      period: "2014 - 2018",
      details: "Projeto final em arquitetura escalável, monitoria acadêmica e participação em iniciação científica."
    },
    {
      course: "Pós-graduação em Engenharia de Software",
      institution: "INSTITUIÇÃO EXEMPLO",
      period: "2019 - 2020",
      details: "Ênfase em qualidade, DevOps, arquitetura distribuída e governança técnica."
    }
  ],
  certifications: [
    {
      name: "Certificação Cloud Practitioner",
      issuer: "AWS",
      year: "2025",
      link: "https://www.credencial-exemplo.com/aws"
    },
    {
      name: "Professional Scrum Master I",
      issuer: "Scrum.org",
      year: "2024",
      link: "https://www.credencial-exemplo.com/psm"
    },
    {
      name: "Google Data Analytics",
      issuer: "Google",
      year: "2023",
      link: "https://www.credencial-exemplo.com/gda"
    },
    {
      name: "UX Foundations",
      issuer: "Interaction Design Foundation",
      year: "2022",
      link: "https://www.credencial-exemplo.com/ux"
    }
  ],
  achievements: [
    "Top Performer por 3 ciclos consecutivos em entregas críticas.",
    "Palestrante interno sobre performance web e acessibilidade.",
    "Mentoria de carreira para +20 profissionais em tecnologia."
  ]
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;

const experienceTimeline = document.getElementById("experienceTimeline");
const projectsGrid = document.getElementById("projectsGrid");
const technicalSkills = document.getElementById("technicalSkills");
const toolsSkills = document.getElementById("toolsSkills");
const softSkills = document.getElementById("softSkills");
const educationList = document.getElementById("educationList");
const certificationsGrid = document.getElementById("certificationsGrid");
const achievementsList = document.getElementById("achievementsList");

const navToggle = document.getElementById("navToggle");
const mainNav = document.getElementById("mainNav");
const themeToggle = document.getElementById("themeToggle");
const backToTop = document.getElementById("backToTop");
const scrollProgress = document.getElementById("scrollProgress");
const cursorGlow = document.getElementById("cursorGlow");

const contactForm = document.getElementById("contactForm");
const formFeedback = document.getElementById("formFeedback");

function renderExperiences() {
  // Renderiza timeline e conteúdo expansível de cada experiência
  experienceTimeline.innerHTML = portfolioData.experiences
    .map((exp, index) => {
      const highlights = exp.highlights.map((item) => `<li>${item}</li>`).join("");
      const details = exp.details.map((item) => `<li>${item}</li>`).join("");

      return `
        <article class="timeline-item glass">
          <div class="timeline-head">
            <h3>${exp.role} • ${exp.company}</h3>
            <p class="timeline-meta">${exp.period} | ${exp.location}</p>
          </div>

          <ul>${highlights}</ul>

          <button class="accordion-btn" aria-expanded="false" aria-controls="exp-details-${index}">Ver mais</button>
          <div class="accordion-content" id="exp-details-${index}" hidden>
            <ul>${details}</ul>
          </div>
        </article>
      `;
    })
    .join("");
}

function renderProjects() {
  // Cria cards de projeto a partir do array JSON
  projectsGrid.innerHTML = portfolioData.projects
    .map(
      (project) => `
      <article class="project-card glass" data-category="${project.category}">
        <h3>${project.title}</h3>
        <p>${project.description}</p>
        <div class="stack-tags">
          ${project.stack.map((tag) => `<span>${tag}</span>`).join("")}
        </div>
        <div class="project-links">
          <a href="${project.demo}" target="_blank" rel="noopener noreferrer" aria-label="Abrir demonstração do projeto ${project.title}">Demo</a>
          <a href="${project.repo}" target="_blank" rel="noopener noreferrer" aria-label="Abrir repositório do projeto ${project.title}">Repo</a>
        </div>
      </article>
    `
    )
    .join("");
}

function renderSkills() {
  // Técnicas com medidor + tags para ferramentas e soft skills
  technicalSkills.innerHTML = portfolioData.skills.technical
    .map(
      (skill) => `
      <div class="meter-item">
        <strong>${skill.name}</strong>
        <div class="meter-track">
          <div class="meter-fill" data-level="${skill.level}" role="progressbar" aria-label="Nível de ${skill.name}" aria-valuemin="0" aria-valuemax="100" aria-valuenow="${skill.level}"></div>
        </div>
      </div>
    `
    )
    .join("");

  toolsSkills.innerHTML = portfolioData.skills.tools.map((tool) => `<span class="tag">${tool}</span>`).join("");
  softSkills.innerHTML = portfolioData.skills.soft.map((soft) => `<span class="tag">${soft}</span>`).join("");
}

function renderEducation() {
  educationList.innerHTML = portfolioData.education
    .map(
      (item) => `
      <article class="education-item glass">
        <h3>${item.course}</h3>
        <p><strong>${item.institution}</strong> • ${item.period}</p>
        <p>${item.details}</p>
      </article>
    `
    )
    .join("");
}

function renderCertifications() {
  certificationsGrid.innerHTML = portfolioData.certifications
    .map(
      (cert) => `
      <article class="cert-card glass">
        <h3>${cert.name}</h3>
        <p><strong>Emissor:</strong> ${cert.issuer}</p>
        <p><strong>Ano:</strong> ${cert.year}</p>
        <a href="${cert.link}" target="_blank" rel="noopener noreferrer" aria-label="Abrir credencial de ${cert.name}">Ver credencial</a>
      </article>
    `
    )
    .join("");

  achievementsList.innerHTML = portfolioData.achievements.map((item) => `<li>${item}</li>`).join("");
}

function setupAccordion() {
  // Accordion para "Ver mais" na experiência
  experienceTimeline.addEventListener("click", (event) => {
    const button = event.target.closest(".accordion-btn");
    if (!button) {
      return;
    }

    const targetId = button.getAttribute("aria-controls");
    const content = document.getElementById(targetId);
    const expanded = button.getAttribute("aria-expanded") === "true";

    button.setAttribute("aria-expanded", String(!expanded));
    button.textContent = expanded ? "Ver mais" : "Ver menos";
    content.hidden = expanded;
  });
}

function setupProjectFilter() {
  // Filtro por categoria com animação de visibilidade
  const filterButtons = document.querySelectorAll(".filter-btn");

  filterButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const filter = button.dataset.filter;

      filterButtons.forEach((btn) => {
        btn.classList.remove("active");
        btn.setAttribute("aria-selected", "false");
      });

      button.classList.add("active");
      button.setAttribute("aria-selected", "true");

      document.querySelectorAll(".project-card").forEach((card) => {
        const isVisible = filter === "all" || card.dataset.category === filter;
        card.classList.toggle("hidden", !isVisible);
        card.setAttribute("aria-hidden", String(!isVisible));
      });
    });
  });
}

function setupSmoothScroll() {
  // Navegação suave com compensação do header fixo
  document.querySelectorAll('a[href^="#"]').forEach((link) => {
    link.addEventListener("click", (event) => {
      const targetSelector = link.getAttribute("href");
      const target = document.querySelector(targetSelector);

      if (!target) {
        return;
      }

      event.preventDefault();
      const offset = document.querySelector(".site-header").offsetHeight + 12;
      const top = target.getBoundingClientRect().top + window.scrollY - offset;

      window.scrollTo({ top, behavior: reduceMotion ? "auto" : "smooth" });
      mainNav.classList.remove("open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

function setupRevealObserver() {
  // IntersectionObserver para fade + slide ao entrar no viewport
  const revealItems = document.querySelectorAll(".reveal");

  if (reduceMotion) {
    revealItems.forEach((item) => item.classList.add("visible"));
    animateSkillMeters();
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");

          if (entry.target.id === "habilidades") {
            animateSkillMeters();
          }

          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  revealItems.forEach((item) => observer.observe(item));
}

function animateSkillMeters() {
  // Anima a largura das barras quando seção de habilidades aparece
  document.querySelectorAll(".meter-fill").forEach((meter) => {
    meter.style.width = `${meter.dataset.level}%`;
  });
}

function setupNavigation() {
  // Menu mobile + alternância de tema Neon Purple/Cyan
  navToggle.addEventListener("click", () => {
    const isExpanded = navToggle.getAttribute("aria-expanded") === "true";
    navToggle.setAttribute("aria-expanded", String(!isExpanded));
    mainNav.classList.toggle("open");
  });

  themeToggle.addEventListener("click", () => {
    const isCyan = document.body.classList.toggle("theme-cyan");
    themeToggle.textContent = isCyan ? "Neon Cyan" : "Neon Purple";

    if (!isCyan) {
      cursorGlow.style.background = "radial-gradient(circle, rgba(124, 58, 237, 0.22), rgba(124, 58, 237, 0) 70%)";
    } else {
      cursorGlow.style.background = "radial-gradient(circle, rgba(34, 211, 238, 0.22), rgba(34, 211, 238, 0) 70%)";
    }
  });
}

function setupScrollState() {
  // Atualiza barra de progresso e botão voltar ao topo
  const updateScroll = () => {
    const scrollTop = window.scrollY;
    const pageHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = pageHeight > 0 ? (scrollTop / pageHeight) * 100 : 0;

    scrollProgress.style.width = `${progress}%`;
    backToTop.classList.toggle("show", scrollTop > 500);
  };

  updateScroll();
  window.addEventListener("scroll", updateScroll, { passive: true });

  backToTop.addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}

function setupCursorGlow() {
  // Glow no cursor apenas em ponteiro fino (desktop)
  const isFinePointer = window.matchMedia("(hover: hover) and (pointer: fine)").matches;

  if (!isFinePointer || reduceMotion) {
    cursorGlow.style.display = "none";
    return;
  }

  window.addEventListener("mousemove", (event) => {
    cursorGlow.style.opacity = "1";
    cursorGlow.style.left = `${event.clientX}px`;
    cursorGlow.style.top = `${event.clientY}px`;
  });
}

function setupContactForm() {
  // Validação simples do formulário com feedback visual
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();

    const nameInput = document.getElementById("nome");
    const emailInput = document.getElementById("email");
    const messageInput = document.getElementById("mensagem");

    const nameValid = nameInput.value.trim().length >= 2;
    const emailValid = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(emailInput.value.trim());
    const messageValid = messageInput.value.trim().length >= 10;

    [nameInput, emailInput, messageInput].forEach((field) => {
      field.classList.remove("invalid");
      field.setAttribute("aria-invalid", "false");
    });

    if (!nameValid || !emailValid || !messageValid) {
      if (!nameValid) {
        nameInput.classList.add("invalid");
        nameInput.setAttribute("aria-invalid", "true");
      }
      if (!emailValid) {
        emailInput.classList.add("invalid");
        emailInput.setAttribute("aria-invalid", "true");
      }
      if (!messageValid) {
        messageInput.classList.add("invalid");
        messageInput.setAttribute("aria-invalid", "true");
      }

      formFeedback.textContent = "Revise os campos: nome (2+), email válido e mensagem com 10+ caracteres.";
      formFeedback.className = "form-feedback error";
      return;
    }

    formFeedback.textContent = "Mensagem validada com sucesso. Integre com seu backend para envio real.";
    formFeedback.className = "form-feedback success";
    contactForm.reset();
  });
}

function setupParticles() {
  // Canvas leve com partículas discretas no fundo
  const canvas = document.getElementById("particlesCanvas");
  const ctx = canvas.getContext("2d", { alpha: true });

  if (!ctx || reduceMotion) {
    if (canvas) {
      canvas.style.display = "none";
    }
    return;
  }

  let width = 0;
  let height = 0;
  let particles = [];
  const maxParticles = window.innerWidth < 900 ? 24 : 40;

  function resizeCanvas() {
    width = canvas.width = window.innerWidth;
    height = canvas.height = window.innerHeight;

    particles = Array.from({ length: maxParticles }, () => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25,
      vy: (Math.random() - 0.5) * 0.25,
      size: Math.random() * 1.7 + 0.35,
      alpha: Math.random() * 0.5 + 0.12
    }));
  }

  function tick() {
    ctx.clearRect(0, 0, width, height);

    particles.forEach((p) => {
      p.x += p.vx;
      p.y += p.vy;

      if (p.x < 0 || p.x > width) {
        p.vx *= -1;
      }
      if (p.y < 0 || p.y > height) {
        p.vy *= -1;
      }

      ctx.beginPath();
      ctx.fillStyle = `rgba(168, 85, 247, ${p.alpha})`;
      ctx.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      ctx.fill();
    });

    requestAnimationFrame(tick);
  }

  resizeCanvas();
  window.addEventListener("resize", resizeCanvas);
  tick();
}

function init() {
  // Inicialização geral da página
  renderExperiences();
  renderProjects();
  renderSkills();
  renderEducation();
  renderCertifications();

  setupAccordion();
  setupProjectFilter();
  setupSmoothScroll();
  setupRevealObserver();
  setupNavigation();
  setupScrollState();
  setupCursorGlow();
  setupContactForm();
  setupParticles();
}

init();
