const dynamicPhrases = [
  "Go-first platform services with gRPC, REST, workers, and reliable APIs",
  "EKS clusters, Terraform modules, VPCs, IAM, S3, RDS, and autoscaling",
  "OpenTelemetry traces, Datadog monitors, Grafana dashboards, and SLOs",
  "pair programming, design docs, runbooks, and product-team enablement",
  "canary releases, rollback paths, CI/CD gates, and fast production feedback",
  "self-driven platform work across competing priorities and high-reliability goals"
];

const experience = [
  {
    company: "Sprouts AI",
    role: "Software Engineer (Golang / Platform Engineering)",
    location: "Chicago, IL",
    dates: "Mar 2025 - Present",
    bullets: [
      "Enabled 4 aligned product teams to ship with higher quality and reliability as measured by 99.95% platform uptime by pair programming daily in Go (70%), developing shared platform libraries and CI/CD templates, and coordinating rollout plans with tact and negotiation across stakeholders.",
      "Cut infrastructure provisioning time 70% as measured by deployment cycles by authoring reusable Terraform modules to deploy and manage EKS clusters, VPC networking, IAM roles, and S3/RDS resources across dev, staging, and production in AWS.",
      "Reduced mean time to detect production incidents 50% as measured by MTTD by instrumenting Go, Java, and Python services end to end with OpenTelemetry and building Datadog dashboards, SLO monitors, and Grafana alerting for aligned product teams.",
      "Improved platform API p99 latency 45% to sub-second levels as measured by 1K+ daily users by building high-throughput backend microservices in Go with gRPC/REST interfaces and asynchronous worker pipelines on AWS, while managing many competing platform requests in a fast-paced environment.",
      "Kept release failure rate under 2% as measured by deployment metrics by planning sprint work with self-driven initiative, negotiating priorities with product teams, and running canary deployments on Kubernetes with Rust and Python microservices."
    ]
  },
  {
    company: "Resilience Inc",
    role: "Software Engineer (Go / Cloud Platform)",
    location: "Chicago, IL",
    dates: "Aug 2023 - Mar 2025",
    bullets: [
      "Cut page load time 30% for 10K+ users as measured by frontend metrics by rewriting performance-critical backend services in Go and Python, deploying them as containerized workloads on EKS/Kubernetes in AWS with Terraform-managed infrastructure.",
      "Achieved 99.9% service availability as measured by tier-one SLA targets by defining Grafana/Prometheus dashboards, OpenTelemetry tracing, and Datadog alerts, then leading incident triage and postmortems with product teams through clear verbal and written communication.",
      "Reduced deployment lead time from days to under 1 hour as measured by release frequency by standardizing Terraform-based infrastructure as code and GitHub Actions CI/CD pipelines with automated Go test, JUnit, and Pytest gates.",
      "Increased cross-team delivery velocity 25% as measured by sprint throughput by pair programming with product engineers, writing clear design docs and runbooks, and communicating trade-offs with tact across engineering and product stakeholders while managing competing priorities.",
      "Lowered AWS spend 20% as measured by infrastructure cost by right-sizing EKS node groups with HPA/Karpenter autoscaling, consolidating shared platform services, and enabling multiple aligned product teams to operate reliably at scale."
    ]
  },
  {
    company: "Tata Steel",
    role: "Software Engineer (Java / Platform)",
    location: "",
    dates: "Apr 2018 - Aug 2023",
    bullets: [
      "Improved API response time 40% and sustained 99.99% uptime as measured by enterprise SLAs by architecting cloud-native Java and Go microservices for enterprise data platforms hosted on AWS (EC2, S3, RDS) with Kubernetes orchestration.",
      "Cut manual processing time 60% as measured by operational efficiency by building end-to-end backend pipelines and platform services for Learning & Development, IRIS, and Coaching workflows, deployed on Kubernetes with Jenkins CI/CD automation and Terraform infrastructure standardization.",
      "Reduced environment drift and setup effort 65% as measured by provisioning time by introducing Terraform infrastructure as code and Jenkins pipelines, standardizing deployments across frontend and backend teams with clear technical documentation and stakeholder communication.",
      "Decreased production incidents 35% as measured by incident volume by rolling out centralized Grafana and CloudWatch monitoring, logging, and alerting, and establishing post-deployment triage and on-call practices at enterprise scale for quality and reliability.",
      "Delivered 15+ releases per quarter as measured by deployment frequency while balancing many competing business priorities by leading a cross-functional team through full SDLC with strong written documentation, tactful negotiation, and self-driven initiative to enable product team success."
    ]
  }
];

const projects = [
  {
    name: "Voting App on Kubernetes",
    category: "infra",
    kicker: "EKS-style platform deployment",
    description: "Multi-service application deployed with Kubernetes primitives, rolling updates, service discovery, and reliability patterns that map cleanly to EKS platform work.",
    tags: ["Kubernetes", "Docker", "Platform"],
    source: "https://github.com/devthedevil/Kubernetes-K8",
    demo: "https://github.com/devthedevil/Kubernetes-K8"
  },
  {
    name: "AskMyStore",
    category: "agents",
    kicker: "Agentic RAG application",
    description: "Production-style agentic RAG application with service orchestration, retrieval, serverless backend patterns, and observable request flow.",
    tags: ["LangGraph", "RAG", "AWS"],
    source: "https://github.com/devthedevil/AskMyStore",
    demo: "https://ask-my-store.vercel.app/"
  },
  {
    name: "AgentFlow",
    category: "agents",
    kicker: "Agent SDK",
    description: "Agent orchestration project focused on handoffs, tool calls, structured workflow execution, and reliable task routing through explicit control paths.",
    tags: ["OpenAI", "Agents", "Tools"],
    source: "https://github.com/devthedevil/openAI-Agent-SDK",
    demo: "https://github.com/devthedevil/openAI-Agent-SDK"
  },
  {
    name: "MCP Tool Integrations",
    category: "agents",
    kicker: "Tool safety surface",
    description: "MCP-based integrations connecting LLM agents to external tools and APIs through standardized interfaces, typed boundaries, and controlled execution paths.",
    tags: ["MCP", "Agents", "Tools"],
    source: "https://github.com/devthedevil/MCP",
    demo: "https://github.com/devthedevil/MCP"
  },
  {
    name: "LangChain Chat with Search",
    category: "agents",
    kicker: "Search-augmented LLM app",
    description: "Conversational search system using retrieval, external search tools, service composition, and context-aware response generation.",
    tags: ["LangChain", "RAG", "Search"],
    source: "https://github.com/devthedevil/LangChain-Chat-with-Search",
    demo: "https://github.com/devthedevil/LangChain-Chat-with-Search"
  },
  {
    name: "HireLoop Go Microservices Platform",
    category: "infra",
    kicker: "Go service platform",
    description: "Production-style hiring platform in Go with concurrent processing, REST APIs, PostgreSQL, Docker, and idiomatic service design patterns.",
    tags: ["Go", "PostgreSQL", "Docker"],
    source: "https://github.com/devthedevil/hireloop",
    demo: "https://github.com/devthedevil/hireloop"
  },
  {
    name: "Real-time Stock Market Analysis Pipeline",
    category: "infra",
    kicker: "Streaming infrastructure",
    description: "Real-time analysis pipeline built around event processing, streaming data movement, backpressure, and production-style operational flow.",
    tags: ["Kafka", "Python", "Streaming"],
    source: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis",
    demo: "https://github.com/devthedevil/Realtime-Stock-Market-Analysis"
  },
  {
    name: "TradeSentinel",
    category: "data",
    kicker: "Risk analytics",
    description: "Market intelligence interface combining signal dashboards, analytics, live deployment polish, and product-ready operational UX.",
    tags: ["React", "Analytics", "Markets"],
    source: "https://github.com/devthedevil/tradesentinel",
    demo: "https://tradesentinel.vercel.app/"
  },
  {
    name: "CME MDP 3.0 Multicast Feed Handler",
    category: "systems",
    kicker: "Low-latency C++",
    description: "C++ multicast market data feed handler for binary protocol parsing, batching, network throughput, and reliability under high-volume event flow.",
    tags: ["C++", "UDP", "Low latency"],
    source: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-",
    demo: "https://github.com/devthedevil/CME-Multicast-Market-Data-Feed-Handler-C-"
  },
  {
    name: "EXPOS Experimental Operating System",
    category: "systems",
    kicker: "Operating systems",
    description: "Experimental operating system work covering process behavior, memory concepts, and low-level execution mechanics that strengthen platform reasoning.",
    tags: ["OS", "Systems", "C"],
    source: "https://github.com/devthedevil/EXPOS",
    demo: "https://github.com/devthedevil/EXPOS"
  },
  {
    name: "Character Device Driver",
    category: "systems",
    kicker: "Kernel interface",
    description: "Linux character device driver implementation for device-level programming, kernel/user-space interaction, and low-level debugging discipline.",
    tags: ["Linux", "Kernel", "C"],
    source: "https://github.com/devthedevil/Character-Device-Driver",
    demo: "https://github.com/devthedevil/Character-Device-Driver"
  },
  {
    name: "16-Bit RISC Processor",
    category: "systems",
    kicker: "Computer architecture",
    description: "Hardware lab project implementing processor concepts across instruction flow, datapath behavior, and computer architecture fundamentals.",
    tags: ["Verilog", "RISC", "Hardware"],
    source: "https://github.com/devthedevil/Hardware-lab",
    demo: "https://github.com/devthedevil/Hardware-lab"
  },
  {
    name: "Oxide HV",
    category: "systems",
    kicker: "Rust virtualization",
    description: "Rust systems project exploring hypervisor concepts, host execution boundaries, and infrastructure control surfaces.",
    tags: ["Rust", "Systems", "Virtualization"],
    source: "https://github.com/devthedevil/oxide-hv",
    demo: "https://oxide-hv.vercel.app/"
  },
  {
    name: "Movie Recommendation Systems",
    category: "data",
    kicker: "IEEE publication",
    description: "IEEE-published comparative study of recommendation systems using feature engineering, model comparison, and evaluation rigor.",
    tags: ["ML", "Research", "Recommendations"],
    source: "https://github.com/devthedevil/Comparative-Study-of-Movie-Recommendation-System/blob/main/Netflix_Movie.ipynb",
    demo: "https://ieeexplore.ieee.org/document/10094480",
    extra: {
      label: "Certificate",
      href: "https://drive.google.com/file/d/1rayr6Cht6quyLUJOXWOAcBi_rxQp2Ol0/view"
    }
  },
  {
    name: "STRANGERS",
    category: "data",
    kicker: "Full-stack app",
    description: "React application with live deployment, interface state, and product-style delivery discipline.",
    tags: ["React", "Frontend", "Deployment"],
    source: "https://github.com/devthedevil/Strangers",
    demo: "https://strangers-react.vercel.app/"
  },
  {
    name: "Pitch Perfect",
    category: "data",
    kicker: "iOS audio app",
    description: "iOS application exploring audio capture, transformation, mobile interaction patterns, and polished client delivery.",
    tags: ["iOS", "Swift", "Audio"],
    source: "https://github.com/devthedevil/Pitch_Perfect",
    demo: "https://github.com/devthedevil/Pitch_Perfect"
  },
  {
    name: "Tic Tac Toe",
    category: "data",
    kicker: "Android app",
    description: "Android game project demonstrating mobile UI, state handling, and application logic in a compact client application.",
    tags: ["Android", "Mobile", "Game"],
    source: "https://github.com/devthedevil/TicTacToe-Game",
    demo: "https://github.com/devthedevil/TicTacToe-Game"
  }
];

function startTypewriter() {
  const target = document.querySelector("#typewriter");
  if (!target) return;

  let phraseIndex = 0;
  let charIndex = 0;
  let deleting = false;

  const tick = () => {
    const phrase = dynamicPhrases[phraseIndex];
    if (deleting) {
      charIndex -= 1;
    } else {
      charIndex += 1;
    }

    target.textContent = phrase.slice(0, charIndex);

    let delay = deleting ? 28 : 54;
    if (!deleting && charIndex === phrase.length) {
      delay = 1450;
      deleting = true;
    } else if (deleting && charIndex === 0) {
      deleting = false;
      phraseIndex = (phraseIndex + 1) % dynamicPhrases.length;
      delay = 280;
    }

    window.setTimeout(tick, delay);
  };

  tick();
}

function renderExperience() {
  const list = document.querySelector("#experience-list");
  if (!list) return;

  list.innerHTML = experience
    .map(
      (item) => `
        <article class="experience-card">
          <div class="experience-meta">
            <h3>${item.company}</h3>
            <p class="role">${item.role}</p>
            <p>${item.location ? `${item.location} | ` : ""}${item.dates}</p>
          </div>
          <ul>
            ${item.bullets.map((bullet) => `<li>${bullet}</li>`).join("")}
          </ul>
        </article>
      `
    )
    .join("");
}

function renderProjects(filter = "all") {
  const grid = document.querySelector("#project-grid");
  if (!grid) return;

  grid.innerHTML = projects
    .map((project, index) => {
      const hidden = filter !== "all" && project.category !== filter ? " is-hidden" : "";
      const accent = ["#58f3df", "#9b7cff", "#ffb55e", "#78e2a5", "#ff7e96"][index % 5];
      return `
        <article class="project-card${hidden}" style="--accent: ${accent}">
          <span class="project-kicker">${project.kicker}</span>
          <h3>${project.name}</h3>
          <p>${project.description}</p>
          <div class="tag-list">
            ${project.tags.map((tag) => `<span>${tag}</span>`).join("")}
          </div>
          <div class="project-links">
            <a href="${project.source}" target="_blank" rel="noreferrer">Source</a>
            <a href="${project.demo}" target="_blank" rel="noreferrer">Demo</a>
            ${project.extra ? `<a href="${project.extra.href}" target="_blank" rel="noreferrer">${project.extra.label}</a>` : ""}
          </div>
        </article>
      `;
    })
    .join("");
}

function setupFilters() {
  const buttons = document.querySelectorAll(".filter-button");
  buttons.forEach((button) => {
    button.addEventListener("click", () => {
      buttons.forEach((item) => item.classList.remove("active"));
      button.classList.add("active");
      renderProjects(button.dataset.filter);
    });
  });
}

function animateMetrics() {
  const metrics = document.querySelectorAll(".metric-number");
  if (!metrics.length) return;

  const run = (entry) => {
    const node = entry.target;
    const value = Number(node.dataset.count || "0");
    const duration = 1100;
    const start = performance.now();

    const step = (now) => {
      const progress = Math.min((now - start) / duration, 1);
      const eased = 1 - Math.pow(1 - progress, 3);
      node.textContent = Math.round(value * eased).toString();
      if (progress < 1) requestAnimationFrame(step);
    };

    requestAnimationFrame(step);
  };

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (!entry.isIntersecting || entry.target.dataset.done) return;
        entry.target.dataset.done = "true";
        run(entry);
      });
    },
    { threshold: 0.5 }
  );

  metrics.forEach((metric) => observer.observe(metric));
}

function setupReveal() {
  const items = document.querySelectorAll(".reveal");
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
        }
      });
    },
    { threshold: 0.12 }
  );

  items.forEach((item) => observer.observe(item));
}

function setupCanvas() {
  const canvas = document.querySelector("#agent-canvas");
  if (!canvas) return;

  const context = canvas.getContext("2d");
  const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  let width = 0;
  let height = 0;
  let particles = [];

  const colors = ["rgba(88, 243, 223, 0.75)", "rgba(155, 124, 255, 0.58)", "rgba(255, 181, 94, 0.56)", "rgba(120, 226, 165, 0.58)"];

  const resize = () => {
    width = canvas.width = window.innerWidth * window.devicePixelRatio;
    height = canvas.height = window.innerHeight * window.devicePixelRatio;
    canvas.style.width = `${window.innerWidth}px`;
    canvas.style.height = `${window.innerHeight}px`;

    const count = Math.min(94, Math.max(38, Math.floor(window.innerWidth / 18)));
    particles = Array.from({ length: count }, (_, index) => ({
      x: Math.random() * width,
      y: Math.random() * height,
      vx: (Math.random() - 0.5) * 0.25 * window.devicePixelRatio,
      vy: (Math.random() - 0.5) * 0.25 * window.devicePixelRatio,
      size: (Math.random() * 1.7 + 0.7) * window.devicePixelRatio,
      color: colors[index % colors.length]
    }));
  };

  const draw = () => {
    context.clearRect(0, 0, width, height);
    context.globalCompositeOperation = "lighter";

    for (let i = 0; i < particles.length; i += 1) {
      const p = particles[i];
      if (!reduceMotion) {
        p.x += p.vx;
        p.y += p.vy;
      }
      if (p.x < 0 || p.x > width) p.vx *= -1;
      if (p.y < 0 || p.y > height) p.vy *= -1;

      context.beginPath();
      context.arc(p.x, p.y, p.size, 0, Math.PI * 2);
      context.fillStyle = p.color;
      context.fill();

      for (let j = i + 1; j < particles.length; j += 1) {
        const q = particles[j];
        const dx = p.x - q.x;
        const dy = p.y - q.y;
        const distance = Math.sqrt(dx * dx + dy * dy);
        const maxDistance = 145 * window.devicePixelRatio;
        if (distance < maxDistance) {
          context.beginPath();
          context.moveTo(p.x, p.y);
          context.lineTo(q.x, q.y);
          context.strokeStyle = `rgba(88, 243, 223, ${0.11 * (1 - distance / maxDistance)})`;
          context.lineWidth = window.devicePixelRatio;
          context.stroke();
        }
      }
    }

    requestAnimationFrame(draw);
  };

  resize();
  window.addEventListener("resize", resize);
  draw();
}

document.addEventListener("DOMContentLoaded", () => {
  startTypewriter();
  renderExperience();
  renderProjects();
  setupFilters();
  animateMetrics();
  setupReveal();
  setupCanvas();
});
