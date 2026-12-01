const fileContents = {
    home: {
        name: 'home.tsx', lang: 'TypeScript',
        breadcrumb: ['abhinay-kalkhanday', 'src', 'home.tsx'],
        content: [
            { num: 1, code: '<span class="comment">// home.tsx — Welcome to my portfolio</span>' },
            { num: 2, code: '<span class="keyword">import</span> { <span class="variable">Engineer</span>, <span class="variable">Builder</span>, <span class="variable">Optimizer</span> } <span class="keyword">from</span> <span class="string">\'./identity\'</span>;' },
            { num: 3, code: '' },
            { num: 4, code: '<span class="keyword">interface</span> <span class="type">Portfolio</span> {' },
            { num: 5, code: '  <span class="property">name</span>: <span class="type">string</span>;' },
            { num: 6, code: '  <span class="property">title</span>: <span class="type">string</span>;' },
            { num: 7, code: '  <span class="property">university</span>: <span class="type">string</span>;' },
            { num: 8, code: '  <span class="property">focus</span>: <span class="type">string</span>[];' },
            { num: 9, code: '  <span class="property">graduation</span>: <span class="type">number</span>;' },
            { num: 10, code: '}' },
            { num: 11, code: '' },
            { num: 12, code: '<span class="keyword">const</span> <span class="variable">abhinay</span>: <span class="type">Portfolio</span> = {' },
            { num: 13, code: '  <span class="property">name</span>: <span class="string">"Abhinay Kalkhanday"</span>,' },
            { num: 14, code: '  <span class="property">title</span>: <span class="string">"Backend Developer"</span>,' },
            { num: 15, code: '  <span class="property">university</span>: <span class="string">"Manipal University Jaipur"</span>,' },
            { num: 16, code: '  <span class="property">focus</span>: [' },
            { num: 17, code: '    <span class="string">"Performance Engineering"</span>,' },
            { num: 18, code: '    <span class="string">"Distributed Systems"</span>,' },
            { num: 19, code: '    <span class="string">"Browser Automation"</span>,' },
            { num: 20, code: '    <span class="string">"API &amp; Data Pipelines"</span>' },
            { num: 21, code: '  ],' },
            { num: 22, code: '  <span class="property">graduation</span>: <span class="number">2026</span>' },
            { num: 23, code: '};' },
            { num: 24, code: '' },
            { num: 25, code: '<span class="keyword">export default</span> <span class="keyword">function</span> <span class="function">Home</span>() {' },
            { num: 26, code: '  <span class="keyword">return</span> (' },
            { num: 27, code: '    &lt;<span class="tag">section</span> <span class="attr">className</span>=<span class="string">"hero"</span>&gt;' },
            { num: 28, code: '      &lt;<span class="tag">h1</span>&gt;Hi, I\'m <span class="variable">{abhinay.name}</span> 👋&lt;/<span class="tag">h1</span>&gt;' },
            { num: 29, code: '      &lt;<span class="tag">p</span>&gt;{abhinay.title} @ <span class="string">Matrix Education</span>&lt;/<span class="tag">p</span>&gt;' },
            { num: 30, code: '      &lt;<span class="tag">p</span>&gt;B.Tech CSE (IoT &amp; Intelligent Systems)&lt;/<span class="tag">p</span>&gt;' },
            { num: 31, code: '    &lt;/<span class="tag">section</span>&gt;' },
            { num: 32, code: '  );' },
            { num: 33, code: '}' },
        ]
    },
    about: {
        name: 'about.html', lang: 'HTML',
        breadcrumb: ['abhinay-kalkhanday', 'src', 'about.html'],
        content: [
            { num: 1, code: '<span class="comment">&lt;!-- about.html — Who I am --&gt;</span>' },
            { num: 2, code: '&lt;<span class="tag">section</span> <span class="attr">id</span>=<span class="string">"about"</span>&gt;' },
            { num: 3, code: '  &lt;<span class="tag">h2</span>&gt;About Me&lt;/<span class="tag">h2</span>&gt;' },
            { num: 4, code: '' },
            { num: 5, code: '  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="string">"bio"</span>&gt;' },
            { num: 6, code: '    &lt;<span class="tag">p</span>&gt;' },
            { num: 7, code: '      I\'m a <span class="string">B.Tech Computer Science</span> student (IoT &amp; Intelligent Systems)' },
            { num: 8, code: '      at <span class="string">Manipal University Jaipur</span>, Class of <span class="string">2026</span>.' },
            { num: 9, code: '      Backend Developer at <span class="string">Matrix Education</span> (Intern: Jan–Jun 2026),' },
            { num: 10, code: '      building caching layers, async queues, and automation pipelines.' },
            { num: 11, code: '    &lt;/<span class="tag">p</span>&gt;' },
            { num: 12, code: '    &lt;<span class="tag">p</span>&gt;' },
            { num: 13, code: '      My work spans <span class="string">performance engineering</span>, <span class="string">distributed systems</span>,' },
            { num: 14, code: '      <span class="string">rate-limited APIs</span>, and <span class="string">data pipelines</span>. I cut server TTFB' },
            { num: 15, code: '      from <span class="string">4.0s → 0.3s across 14 sites</span> and built services wrapping' },
            { num: 16, code: '      <span class="string">244 live REST endpoints</span> with GCRA backpressure.' },
            { num: 17, code: '    &lt;/<span class="tag">p</span>&gt;' },
            { num: 18, code: '    &lt;<span class="tag">p</span>&gt;' },
            { num: 19, code: '      I\'m passionate about building resilient, production-grade systems' },
            { num: 20, code: '      that solve real-world problems at scale.' },
            { num: 21, code: '    &lt;/<span class="tag">p</span>&gt;' },
            { num: 22, code: '  &lt;/<span class="tag">div</span>&gt;' },
            { num: 23, code: '' },
            { num: 24, code: '  &lt;<span class="tag">div</span> <span class="attr">class</span>=<span class="string">"interests"</span>&gt;' },
            { num: 25, code: '    &lt;<span class="tag">h3</span>&gt;Interests&lt;/<span class="tag">h3</span>&gt;' },
            { num: 26, code: '    &lt;<span class="tag">ul</span>&gt;' },
            { num: 27, code: '      &lt;<span class="tag">li</span>&gt;Performance Engineering &amp; Optimization&lt;/<span class="tag">li</span>&gt;' },
            { num: 28, code: '      &lt;<span class="tag">li</span>&gt;Distributed Systems &amp; Job Orchestration&lt;/<span class="tag">li</span>&gt;' },
            { num: 29, code: '      &lt;<span class="tag">li</span>&gt;Machine Learning &amp; Computer Vision&lt;/<span class="tag">li</span>&gt;' },
            { num: 30, code: '      &lt;<span class="tag">li</span>&gt;Browser Automation &amp; Web Scraping&lt;/<span class="tag">li</span>&gt;' },
            { num: 31, code: '      &lt;<span class="tag">li</span>&gt;DevOps &amp; Infrastructure&lt;/<span class="tag">li</span>&gt;' },
            { num: 32, code: '    &lt;/<span class="tag">ul</span>&gt;' },
            { num: 33, code: '  &lt;/<span class="tag">div</span>&gt;' },
            { num: 34, code: '&lt;/<span class="tag">section</span>&gt;' },
        ]
    },
    projects: {
        name: 'projects.js', lang: 'JavaScript',
        breadcrumb: ['abhinay-kalkhanday', 'src', 'projects.js'],
        content: [
            { num: 1, code: '<span class="comment">// projects.js — Featured Projects</span>' },
            { num: 2, code: '' },
            { num: 3, code: '<span class="keyword">const</span> <span class="variable">projects</span> = [' },
            { num: 4, code: '  {' },
            { num: 5, code: '    <span class="property">name</span>: <span class="string">"Judicial Delay Analytics Platform"</span>,' },
            { num: 6, code: '    <span class="property">description</span>: <span class="string">"Court-delay analytics across public Indian portals"</span>,' },
            { num: 7, code: '    <span class="property">tech</span>: [<span class="string">"FastAPI"</span>, <span class="string">"PostgreSQL"</span>, <span class="string">"Redis"</span>, <span class="string">"Celery"</span>, <span class="string">"Docker"</span>],' },
            { num: 8, code: '    <span class="property">highlights</span>: [' },
            { num: 9, code: '      <span class="string">"3-tier cache (in-memory, Redis, materialized views, pg_trgm)"</span>,' },
            { num: 10, code: '      <span class="string">"9-service Docker stack with 6-queue priority Celery pipeline"</span>,' },
            { num: 11, code: '      <span class="string">"Kaplan-Meier survival &amp; up-to-1,000-case batch scoring APIs"</span>,' },
            { num: 12, code: '      <span class="string">"Prometheus telemetry &amp; isolated broker/cache Redis instances"</span>' },
            { num: 13, code: '    ]' },
            { num: 14, code: '  },' },
            { num: 15, code: '  {' },
            { num: 16, code: '    <span class="property">name</span>: <span class="string">"Api-everything"</span>,' },
            { num: 17, code: '    <span class="property">description</span>: <span class="string">"Wraps websites without public APIs into REST endpoints"</span>,' },
            { num: 18, code: '    <span class="property">tech</span>: [<span class="string">"Python"</span>, <span class="string">"FastAPI"</span>, <span class="string">"asyncio"</span>, <span class="string">"Playwright"</span>, <span class="string">"pytest"</span>],' },
            { num: 19, code: '    <span class="property">highlights</span>: [' },
            { num: 20, code: '      <span class="string">"244 verified REST endpoints with bounded queues &amp; HTTP 429 shedding"</span>,' },
            { num: 21, code: '      <span class="string">"Per-domain GCRA rate limiting &amp; pre-warmed isolated browsers"</span>,' },
            { num: 22, code: '      <span class="string">"Eliminated launch contention (2.3–4.6s warm vs. 6.7–14.8s)"</span>,' },
            { num: 23, code: '      <span class="string">"Verified 100 concurrent callers, Prometheus &amp; Bearer/DNS guards"</span>' },
            { num: 24, code: '    ]' },
            { num: 25, code: '  },' },
            { num: 26, code: '  {' },
            { num: 27, code: '    <span class="property">name</span>: <span class="string">"Quora &amp; Reddit Activity Dashboard (Private)"</span>,' },
            { num: 28, code: '    <span class="property">description</span>: <span class="string">"Analytics platform &amp; licensing proxy tracking 78 accounts"</span>,' },
            { num: 29, code: '    <span class="property">tech</span>: [<span class="string">"Node.js"</span>, <span class="string">"Express 5"</span>, <span class="string">"SQLite"</span>, <span class="string">"Cloudflare KV"</span>, <span class="string">"Playwright"</span>],' },
            { num: 30, code: '    <span class="property">highlights</span>: [' },
            { num: 31, code: '      <span class="string">"Cut Google Sheets reads 150+ to 1 via TTL caches &amp; batch writes"</span>,' },
            { num: 32, code: '      <span class="string">"GraphQL interception achieving 100% parity benchmark on 78 profiles"</span>,' },
            { num: 33, code: '      <span class="string">"Cloudflare Workers + KV licensing proxy (5-device policy)"</span>,' },
            { num: 34, code: '      <span class="string">"Atomic auto-updater with path-traversal guards &amp; DB rollback"</span>' },
            { num: 35, code: '    ]' },
            { num: 36, code: '  }' },
            { num: 37, code: '];' },
            { num: 38, code: '' },
            { num: 39, code: '<span class="keyword">export</span> <span class="keyword">default</span> <span class="variable">projects</span>;' },
        ]
    },
    skills: {
        name: 'skills.json', lang: 'JSON',
        breadcrumb: ['abhinay-kalkhanday', 'src', 'skills.json'],
        content: [
            { num: 1, code: '{' },
            { num: 2, code: '  <span class="property">"languages"</span>: [' },
            { num: 3, code: '    <span class="string">"Python"</span>, <span class="string">"TypeScript"</span>, <span class="string">"JavaScript"</span>, <span class="string">"SQL"</span>, <span class="string">"Java (basic)"</span>' },
            { num: 4, code: '  ],' },
            { num: 5, code: '  <span class="property">"backend_and_apis"</span>: [' },
            { num: 6, code: '    <span class="string">"FastAPI"</span>, <span class="string">"Node.js"</span>, <span class="string">"Express 5"</span>, <span class="string">"Celery"</span>, <span class="string">"BullMQ"</span>, <span class="string">"REST APIs"</span>' },
            { num: 7, code: '  ],' },
            { num: 8, code: '  <span class="property">"databases_and_caching"</span>: [' },
            { num: 9, code: '    <span class="string">"PostgreSQL (pg_trgm)"</span>, <span class="string">"Redis"</span>, <span class="string">"SQLite"</span>, <span class="string">"MongoDB"</span>, <span class="string">"Alembic"</span>' },
            { num: 10, code: '  ],' },
            { num: 11, code: '  <span class="property">"infrastructure"</span>: [' },
            { num: 12, code: '    <span class="string">"Docker"</span>, <span class="string">"Cloudflare Workers/KV"</span>, <span class="string">"GitHub Actions (CI/CD)"</span>, <span class="string">"GitLab"</span>, <span class="string">"Prometheus"</span>' },
            { num: 13, code: '  ],' },
            { num: 14, code: '  <span class="property">"automation_and_testing"</span>: [' },
            { num: 15, code: '    <span class="string">"Playwright"</span>, <span class="string">"GCRA Rate Limiting"</span>,' },
            { num: 16, code: '    <span class="string">"Idempotency Guards"</span>, <span class="string">"Pytest"</span>, <span class="string">"Vitest"</span>, <span class="string">"OWASP ZAP"</span>' },
            { num: 17, code: '  ],' },
            { num: 18, code: '  <span class="property">"coursework"</span>: [' },
            { num: 19, code: '    <span class="string">"DSA"</span>, <span class="string">"DBMS"</span>, <span class="string">"Operating Systems"</span>, <span class="string">"Computer Networks"</span>, <span class="string">"OOP"</span>' },
            { num: 20, code: '  ]' },
            { num: 21, code: '}' },
        ]
    },
    experience: {
        name: 'experience.ts', lang: 'TypeScript',
        breadcrumb: ['abhinay-kalkhanday', 'src', 'experience.ts'],
        content: [
            { num: 1, code: '<span class="comment">// experience.ts — professional journey</span>' },
            { num: 2, code: '' },
            { num: 3, code: '<span class="keyword">interface</span> <span class="type">Career</span> <span class="keyword">extends</span> <span class="type">Timeline</span> {}' },
            { num: 4, code: '' },
            { num: 5, code: '<span class="keyword">const</span> <span class="variable">experience</span>: <span class="type">Career</span>[] = [' },
            { num: 6, code: '  {' },
            { num: 7, code: '    <span class="property">period</span>: <span class="string">"Jan 2026 – Present"</span>,' },
            { num: 8, code: '    <span class="property">role</span>: <span class="string">"Backend Developer (Intern: Jan–Jun 2026)"</span>,' },
            { num: 9, code: '    <span class="property">company</span>: <span class="string">"@ Matrix Education, Jaipur"</span>,' },
            { num: 10, code: '    <span class="property">achievements</span>: [' },
            { num: 11, code: '      <span class="string">"3-layer caching across 14 sites (TTFB 4.0s → 0.3s, load 45s → 5.6s)"</span>,' },
            { num: 12, code: '      <span class="string">"Fixed 1 req/s polling leak; decoupled Express 5 + SQLite FSM queue"</span>,' },
            { num: 13, code: '      <span class="string">"BullMQ/Redis ingestion processing 514 live feeds across 70 portals"</span>,' },
            { num: 14, code: '      <span class="string">"GitHub Actions CI/CD regression checks + Jira Cloud v3 auto-triage"</span>,' },
            { num: 15, code: '      <span class="string">"Hardened 14 deployments (RPC locks, Dependabot, GitLab backups, OWASP ZAP)"</span>' },
            { num: 16, code: '    ],' },
            { num: 17, code: '    <span class="property">tech</span>: [<span class="string">"TypeScript"</span>, <span class="string">"FastAPI"</span>, <span class="string">"Express 5"</span>,' },
            { num: 18, code: '           <span class="string">"BullMQ/Redis"</span>, <span class="string">"Cloudflare"</span>, <span class="string">"Playwright"</span>]' },
            { num: 19, code: '  },' },
            { num: 21, code: '  {' },
            { num: 22, code: '    <span class="property">period</span>: <span class="string">"May 2024 – Jun 2024"</span>,' },
            { num: 23, code: '    <span class="property">role</span>: <span class="string">"Intern — ATS &amp; SCADA Systems"</span>,' },
            { num: 24, code: '    <span class="property">company</span>: <span class="string">"@ Jaipur Metro Rail Corporation"</span>,' },
            { num: 25, code: '    <span class="property">achievements</span>: [' },
            { num: 26, code: '      <span class="string">"Analyzed complex ATS &amp; SCADA architectures"</span>,' },
            { num: 27, code: '      <span class="string">"Authored technical training suite for new interns"</span>,' },
            { num: 28, code: '      <span class="string">"Training material adopted as standard onboarding"</span>' },
            { num: 29, code: '    ],' },
            { num: 30, code: '    <span class="property">tech</span>: [<span class="string">"SCADA"</span>, <span class="string">"ATS"</span>, <span class="string">"Technical Documentation"</span>]' },
            { num: 31, code: '  }' },
            { num: 32, code: '];' },
            { num: 33, code: '' },
            { num: 34, code: '<span class="keyword">const</span> <span class="variable">education</span> = {' },
            { num: 35, code: '  <span class="property">degree</span>: <span class="string">"B.Tech Computer Science (IoT &amp; Intelligent Systems)"</span>,' },
            { num: 36, code: '  <span class="property">university</span>: <span class="string">"Manipal University Jaipur"</span>,' },
            { num: 37, code: '  <span class="property">location</span>: <span class="string">"Jaipur, Rajasthan"</span>,' },
            { num: 38, code: '  <span class="property">graduation</span>: <span class="number">2026</span>' },
            { num: 39, code: '};' },
            { num: 40, code: '' },
            { num: 41, code: '<span class="keyword">export</span> { <span class="variable">experience</span>, <span class="variable">education</span> };' },
        ]
    },
    contact: {
        name: 'contact.css', lang: 'CSS',
        breadcrumb: ['abhinay-kalkhanday', 'src', 'contact.css'],
        content: [
            { num: 1, code: '<span class="comment">/* contact.css — Let\'s connect! */</span>' },
            { num: 2, code: '' },
            { num: 3, code: '<span class="tag">.contact-section</span> {' },
            { num: 4, code: '  <span class="property">display</span>: <span class="string">flex</span>;' },
            { num: 5, code: '  <span class="property">flex-direction</span>: <span class="string">column</span>;' },
            { num: 6, code: '  <span class="property">align-items</span>: <span class="string">center</span>;' },
            { num: 7, code: '  <span class="property">padding</span>: <span class="number">60px</span> <span class="number">20px</span>;' },
            { num: 8, code: '  <span class="property">background</span>: <span class="string">linear-gradient(135deg, #0f0c29, #302b63, #24243e)</span>;' },
            { num: 9, code: '}' },
            { num: 10, code: '' },
            { num: 11, code: '<span class="tag">.contact-links</span> {' },
            { num: 12, code: '  <span class="property">display</span>: <span class="string">flex</span>;' },
            { num: 13, code: '  <span class="property">gap</span>: <span class="number">24px</span>;' },
            { num: 14, code: '  <span class="property">margin-top</span>: <span class="number">32px</span>;' },
            { num: 15, code: '}' },
            { num: 16, code: '' },
            { num: 17, code: '<span class="tag">.contact-links</span> <span class="tag">a</span> {' },
            { num: 18, code: '  <span class="property">color</span>: <span class="string">#ffffff</span>;' },
            { num: 19, code: '  <span class="property">text-decoration</span>: <span class="string">none</span>;' },
            { num: 20, code: '  <span class="property">font-size</span>: <span class="number">16px</span>;' },
            { num: 21, code: '  <span class="property">padding</span>: <span class="number">12px</span> <span class="number">24px</span>;' },
            { num: 22, code: '  <span class="property">border</span>: <span class="number">1px</span> <span class="string">solid rgba(255,255,255,0.2)</span>;' },
            { num: 23, code: '  <span class="property">border-radius</span>: <span class="number">8px</span>;' },
            { num: 24, code: '  <span class="property">transition</span>: <span class="string">all 0.3s ease</span>;' },
            { num: 25, code: '}' },
            { num: 26, code: '' },
            { num: 27, code: '<span class="tag">.contact-links</span> <span class="tag">a</span><span class="keyword">:hover</span> {' },
            { num: 28, code: '  <span class="property">background</span>: <span class="string">rgba(0, 122, 204, 0.2)</span>;' },
            { num: 29, code: '  <span class="property">border-color</span>: <span class="string">#007acc</span>;' },
            { num: 30, code: '  <span class="property">transform</span>: <span class="string">translateY(-2px)</span>;' },
            { num: 31, code: '}' },
            { num: 32, code: '' },
            { num: 33, code: '<span class="comment">/* 📧 Email: abhinay2003kalkhanday@gmail.com */</span>' },
            { num: 34, code: '<span class="comment">/* 📱 Phone: +91 9875800189 */</span>' },
            { num: 35, code: '<span class="comment">/* 💼 LinkedIn: linkedin.com/in/abhinay-kalkhanday */</span>' },
            { num: 36, code: '<span class="comment">/* 🐙 GitHub: github.com/Abhinay-kal */</span>' },
            { num: 37, code: '<span class="comment">/* 🌐 Portfolio: abhinay-kal.github.io */</span>' },
        ]
    },
    readme: {
        name: 'README.md', lang: 'Markdown',
        breadcrumb: ['abhinay-kalkhanday', 'README.md'],
        content: [
            { num: 1, code: '<span class="tag"># Abhinay Kalkhanday — Portfolio</span>' },
            { num: 2, code: '' },
            { num: 3, code: '<span class="string">> Backend Developer | Performance &amp; Distributed Systems Engineer</span>' },
            { num: 4, code: '' },
            { num: 5, code: '<span class="tag">## 🚀 Quick Start</span>' },
            { num: 6, code: '<span class="text">Explore the files in the sidebar to learn more about my skills, experience, and projects.</span>' },
            { num: 7, code: '<span class="text">You can also try using the Terminal or asking the Copilot below!</span>' }
        ]
    },
    resume: {
        name: 'Abhinay_Kalkhanday_Resume.pdf', lang: 'PDF',
        breadcrumb: ['abhinay-kalkhanday', 'Abhinay_Kalkhanday_Resume.pdf'],
        content: [
            { num: 1, code: '<span class="comment">Loading PDF Viewer...</span>' },
            { num: 2, code: '<span class="keyword">Please check the real PDF file in the repository</span>' }
        ]
    }
};

let openTabs = ['home'];
let activeTab = 'home';

function updateTabsUI() {
    const tabsContainer = document.getElementById('tabsContainer');
    tabsContainer.innerHTML = '';
    
    openTabs.forEach(fileKey => {
        const file = fileContents[fileKey];
        if(!file) return;
        const iconClass = getIconClass(fileKey);
        
        const tabEl = document.createElement('div');
        tabEl.className = `tab ${activeTab === fileKey ? 'active' : ''}`;
        tabEl.onclick = () => switchTab(fileKey);
        tabEl.innerHTML = `
            <i class="${iconClass}"></i>
            <span>${file.name}</span>
            <span class="tab-close" onclick="event.stopPropagation(); closeTab('${fileKey}')">×</span>
        `;
        tabsContainer.appendChild(tabEl);
    });
}

function getIconClass(fileKey) {
    switch(fileKey) {
        case 'home': return 'fab fa-react';
        case 'about': return 'fab fa-html5';
        case 'projects': return 'fab fa-js';
        case 'skills': return 'fas fa-code';
        case 'experience': return 'fab fa-js';
        case 'contact': return 'fab fa-css3-alt';
        case 'readme': return 'fas fa-book';
        case 'resume': return 'fas fa-file-pdf';
        default: return 'fas fa-file';
    }
}

function switchTab(fileKey) {
    if(!openTabs.includes(fileKey)) {
        openTabs.push(fileKey);
    }
    activeTab = fileKey;
    updateTabsUI();
    renderContent();
    updateSidebarUI();
}

function closeTab(fileKey) {
    openTabs = openTabs.filter(t => t !== fileKey);
    if(activeTab === fileKey) {
        activeTab = openTabs.length > 0 ? openTabs[openTabs.length - 1] : null;
    }
    updateTabsUI();
    renderContent();
    updateSidebarUI();
}

function openFile(fileKey) {
    switchTab(fileKey);
}

function updateSidebarUI() {
    document.querySelectorAll('.tree-item.file').forEach(el => {
        el.classList.remove('active');
        if(el.getAttribute('data-file') === activeTab) {
            el.classList.add('active');
        }
    });
}

function renderContent() {
    const editor = document.getElementById('editorContent');
    const breadcrumb = document.getElementById('breadcrumb');
    
    if(!activeTab || !fileContents[activeTab]) {
        editor.innerHTML = '<div class="welcome-page"><h1>No file is open</h1></div>';
        breadcrumb.innerHTML = '';
        return;
    }
    
    const file = fileContents[activeTab];
    document.getElementById('statusLang').innerText = file.lang;
    
    breadcrumb.innerHTML = file.breadcrumb.map((crumb, idx) => 
        `<span>${crumb}</span>${idx < file.breadcrumb.length - 1 ? '<i class="fas fa-chevron-right" style="font-size:8px;"></i>' : ''}`
    ).join('');
    
    let html = '';
    file.content.forEach(line => {
        html += `<div class="code-line">
            <div class="line-number">${line.num}</div>
            <div class="code-text">${line.code}</div>
        </div>`;
    });
    
    editor.innerHTML = html;
}

function updateTime() {
    const now = new Date();
    document.getElementById('statusTime').innerText = now.toLocaleTimeString([], {hour: '2-digit', minute:'2-digit'});
}
setInterval(updateTime, 1000);
updateTime();

// Terminal functionality
const terminalInput = document.getElementById('terminalInput');
const terminalBody = document.getElementById('terminalBody');

terminalInput.addEventListener('keydown', function(e) {
    if(e.key === 'Enter') {
        const cmdLine = this.value.trim();
        if(cmdLine) {
            const line = document.createElement('div');
            line.innerHTML = `<span class="terminal-prompt">abhinay@portfolio:~$ </span>${cmdLine}`;
            terminalBody.insertBefore(line, terminalInput.parentElement);
            
            const response = document.createElement('div');
            response.style.color = 'var(--text-secondary)';
            response.style.whiteSpace = 'pre-wrap';
            
            const args = cmdLine.split(' ').filter(Boolean);
            const cmd = args[0].toLowerCase();
            
            if(cmd === 'help') {
                response.innerHTML = `Available commands:
ls — list files in current directory
pwd — print working directory
cd &lt;dir&gt; — change directory (cd .. to go up)
cat &lt;file&gt; — view / open a file in the editor
open &lt;file&gt; — same as cat
whoami — who am I?
echo &lt;text&gt; — print text
date — show current date & time
git log — show recent commits
python --version — show Python version
clear — clear the terminal`;
            } else if(cmd === 'clear') {
                terminalBody.innerHTML = '';
                terminalBody.appendChild(terminalInput.parentElement);
                this.value = '';
                return;
            } else if(cmd === 'whoami') {
                response.innerHTML = 'visitor';
            } else if(cmd === 'ls') {
                response.innerHTML = 'src  public  package.json  README.md';
            } else if(cmd === 'pwd') {
                response.innerHTML = '/home/abhinay/portfolio';
            } else if(cmd === 'cd') {
                if(args[1]) {
                    response.innerHTML = `cd: ${args[1]}: Permission denied or directory not found`;
                } else {
                    response.innerHTML = '';
                }
            } else if(cmd === 'cat' || cmd === 'open') {
                const file = args[1];
                if(file === 'README.md') {
                    openFile('readme');
                    response.innerHTML = 'Opening README.md...';
                } else if(file === 'package.json') {
                    openFile('skills');
                    response.innerHTML = 'Opening package.json...';
                } else if(file) {
                    response.innerHTML = `cat: ${file}: No such file or directory`;
                } else {
                    response.innerHTML = 'Usage: cat <file>';
                }
            } else if(cmd === 'echo') {
                response.innerHTML = args.slice(1).join(' ');
            } else if(cmd === 'date') {
                response.innerHTML = new Date().toString();
            } else if(cmdLine === 'git log') {
                response.innerHTML = `commit 7a8b9c0d1e2f3a4b5c6d7e8f9a0b1c2d3e4f5a6b
Author: Abhinay Kalkhanday &lt;abhinay2003kalkhanday@gmail.com&gt;
Date:   Today

    Initial commit: Awesome portfolio launched!`;
            } else if(cmdLine === 'python --version' || cmdLine === 'python3 --version') {
                response.innerHTML = 'Python 3.10.12';
            } else {
                response.innerHTML = `Command not found: ${cmd}`;
            }
            if (response.innerHTML !== '') {
                terminalBody.insertBefore(response, terminalInput.parentElement);
            }
        }
        this.value = '';
        terminalBody.scrollTop = terminalBody.scrollHeight;
    }
});

function toggleTerminal() {
    const terminal = document.getElementById('terminalPanel');
    terminal.classList.toggle('hidden');
}

function clearTerminal() {
    terminalBody.innerHTML = '';
    terminalBody.appendChild(terminalInput.parentElement);
}

// Copilot functionality
function toggleCopilot() {
    const panel = document.getElementById('copilotPanel');
    panel.classList.toggle('hidden');
}

function askCopilot(msg) {
    document.getElementById('copilotInput').value = msg;
    sendCopilotMessage();
}

const COPILOT_API = 'https://abhinay-copilot.abhinay-kal.workers.dev';
const copilotHistory = [];
let copilotBusy = false;

function copilotLightTheme() {
    const v = {'--bg-primary':'#ffffff','--bg-secondary':'#f3f3f3','--bg-tertiary':'#e8e8e8','--bg-sidebar':'#f3f3f3',
        '--bg-tab-active':'#ffffff','--bg-tab-inactive':'#ececec','--text-primary':'#333333','--text-secondary':'#666666',
        '--text-bright':'#000000','--bg-terminal':'#f8f8f8'};
    Object.entries(v).forEach(([k, val]) => document.documentElement.style.setProperty(k, val));
}

// Page-control commands that are handled in the browser, not by the LLM.
function copilotLocalCommand(msg) {
    const lower = msg.toLowerCase();
    if (lower.startsWith('open ')) {
        const name = lower.slice(5).trim();
        const key = Object.keys(fileContents).find(k => fileContents[k].name.toLowerCase().includes(name) || k.toLowerCase().includes(name));
        if (key) { openFile(key); return `Opened **${fileContents[key].name}** in the editor.`; }
        return `I couldn't find a file matching "${name}". Try home.tsx or README.md.`;
    }
    if (lower.includes('light mode') || lower.includes('light theme')) { copilotLightTheme(); return 'Switched to the light theme. ☀️'; }
    if (lower.includes('dark mode') || lower.includes('dark theme')) { document.documentElement.style.cssText = ''; return 'Back to the dark theme. 🌙'; }
    if (lower.includes('show preview') || lower.includes('live preview')) {
        const pane = document.getElementById('previewPane');
        if (pane && pane.classList.contains('hidden')) { togglePreview(); return 'Opened the Live Preview panel. 👀'; }
        return 'The Live Preview panel is already open.';
    }
    return null;
}

function copilotFormat(text) {
    const esc = text.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
    return esc
        .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
        .replace(/`(.*?)`/g, '<code style="background:var(--bg-input);padding:2px 4px;border-radius:3px;font-family:monospace;">$1</code>')
        .replace(/(https?:\/\/[^\s<)]+)/g, '<a href="$1" target="_blank" rel="noopener" style="color:var(--accent);">$1</a>')
        .replace(/(^|\n)[*-] /g, '$1• ')
        .replace(/\n/g, '<br>');
}

function copilotAddMessage(role, html) {
    const messages = document.getElementById('copilotMessages');
    const el = document.createElement('div');
    el.className = `copilot-msg ${role} fade-in`;
    el.innerHTML = html;
    messages.appendChild(el);
    messages.scrollTop = messages.scrollHeight;
    return el;
}

function copilotSetRemaining(n) {
    const footer = document.querySelector('.copilot-footer span');
    if (footer) footer.textContent = `${n} message${n === 1 ? '' : 's'} left today · AI can make mistakes`;
}

async function sendCopilotMessage() {
    const input = document.getElementById('copilotInput');
    const msg = input.value.trim();
    if (!msg || copilotBusy) return;
    input.value = '';

    copilotAddMessage('user', copilotFormat(msg));
    const local = copilotLocalCommand(msg);
    if (local) { copilotAddMessage('bot', copilotFormat(local)); return; }

    copilotBusy = true;
    const thinking = copilotAddMessage('bot', '<div class="typing-indicator"><span></span><span></span><span></span></div>');
    copilotHistory.push({ role: 'user', content: msg });
    try {
        const res = await fetch(COPILOT_API, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify({ messages: copilotHistory.slice(-6) }),
        });
        const data = await res.json();
        const reply = data.reply || data.error || 'Something went wrong. Please try again.';
        thinking.innerHTML = copilotFormat(reply);
        if (res.ok) copilotHistory.push({ role: 'assistant', content: reply });
        else copilotHistory.pop();
        if (typeof data.remaining === 'number') copilotSetRemaining(data.remaining);
    } catch (e) {
        copilotHistory.pop();
        thinking.innerHTML = copilotFormat("I can't reach the server right now. You can email Abhinay at **abhinay2003kalkhanday@gmail.com**.");
    } finally {
        copilotBusy = false;
        document.getElementById('copilotMessages').scrollTop = document.getElementById('copilotMessages').scrollHeight;
    }
}

document.getElementById('copilotInput').addEventListener('keydown', e => {
    if (e.key === 'Enter' && !e.shiftKey) { e.preventDefault(); sendCopilotMessage(); }
});

// Initialize UI
updateTabsUI();
renderContent();

// Resizer logic
const sidebarResizer = document.getElementById('sidebarResizer');
const sidebar = document.getElementById('sidebar');

let isResizingSidebar = false;

sidebarResizer.addEventListener('mousedown', (e) => {
    isResizingSidebar = true;
    sidebarResizer.classList.add('resizing');
    document.body.style.cursor = 'col-resize';
});

const terminalResizer = document.getElementById('terminalResizer');
const terminalPanel = document.getElementById('terminalPanel');

let isResizingTerminal = false;

terminalResizer.addEventListener('mousedown', (e) => {
    isResizingTerminal = true;
    terminalResizer.classList.add('resizing');
    document.body.style.cursor = 'row-resize';
});

document.addEventListener('mousemove', (e) => {
    if (isResizingSidebar) {
        const newWidth = e.clientX - sidebar.getBoundingClientRect().left;
        if (newWidth > 150 && newWidth < 500) {
            sidebar.style.width = newWidth + 'px';
        }
    }
    if (isResizingTerminal) {
        const containerHeight = document.querySelector('.editor-area').getBoundingClientRect().height;
        const newHeight = containerHeight - (e.clientY - document.querySelector('.editor-area').getBoundingClientRect().top);
        if (newHeight > 100 && newHeight < containerHeight - 100) {
            terminalPanel.style.height = newHeight + 'px';
        }
    }
});

document.addEventListener('mouseup', () => {
    if (isResizingSidebar) {
        isResizingSidebar = false;
        sidebarResizer.classList.remove('resizing');
        document.body.style.cursor = 'default';
    }
    if (isResizingTerminal) {
        isResizingTerminal = false;
        terminalResizer.classList.remove('resizing');
        document.body.style.cursor = 'default';
    }
});

// Activity Bar functionality
const originalFileTreeHTML = document.querySelector('.file-tree').innerHTML;

function switchActivity(element, activityName) {
    const isActive = element.classList.contains('active');
    
    // Remove active from all
    document.querySelectorAll('.activity-icon').forEach(icon => icon.classList.remove('active'));
    
    if (isActive) {
        // Toggle sidebar visibility off
        sidebar.classList.add('hidden');
        sidebarResizer.classList.add('hidden');
    } else {
        // Toggle sidebar visibility on and set active
        sidebar.classList.remove('hidden');
        sidebarResizer.classList.remove('hidden');
        element.classList.add('active');
        
        // Change sidebar header
        const sidebarHeader = document.querySelector('.sidebar-header span');
        sidebarHeader.innerText = activityName.toUpperCase();
        
        // Change content based on activity
        const fileTree = document.querySelector('.file-tree');
        if (activityName === 'Explorer') {
            fileTree.innerHTML = originalFileTreeHTML;
            updateSidebarUI(); // Re-apply active state to current file
        } else if (activityName === 'Search') {
            fileTree.innerHTML = `
                <div style="padding: 16px;">
                    <input type="text" placeholder="Search" style="width: 100%; padding: 4px 8px; background: var(--bg-input); border: 1px solid var(--border-color); color: var(--text-primary); border-radius: 2px; margin-bottom: 8px;">
                    <input type="text" placeholder="Replace" style="width: 100%; padding: 4px 8px; background: var(--bg-input); border: 1px solid var(--border-color); color: var(--text-primary); border-radius: 2px;">
                    <div style="margin-top: 16px; font-size: 11px; color: var(--text-secondary);">No results found.</div>
                </div>
            `;
        } else if (activityName === 'Source Control') {
            fileTree.innerHTML = `
                <div style="padding: 16px;">
                    <div style="font-size: 11px; margin-bottom: 8px; color: var(--text-secondary);">CHANGES (0)</div>
                    <div style="font-size: 12px; display: flex; align-items: center; gap: 8px; color: var(--text-primary);">
                        <i class="fas fa-check" style="color: var(--lightgreen);"></i> Working tree clean
                    </div>
                    <button style="margin-top: 16px; width: 100%; padding: 6px; background: var(--accent); color: white; border: none; border-radius: 2px; cursor: pointer;">Commit</button>
                </div>
            `;
        } else if (activityName === 'Run & Debug') {
            fileTree.innerHTML = `
                <div style="padding: 16px;">
                    <button style="width: 100%; padding: 6px; background: var(--accent); color: white; border: none; border-radius: 2px; cursor: pointer; margin-bottom: 16px;">Run and Debug</button>
                    <div style="font-size: 11px; color: var(--text-secondary);">To customize Run and Debug, open a folder and create a launch.json file.</div>
                </div>
            `;
        } else if (activityName === 'Extensions') {
            fileTree.innerHTML = `
                <div style="padding: 16px;">
                    <input type="text" placeholder="Search Extensions in Marketplace" style="width: 100%; padding: 4px 8px; background: var(--bg-input); border: 1px solid var(--border-color); color: var(--text-primary); border-radius: 2px; margin-bottom: 16px;">
                    <div style="font-size: 11px; margin-bottom: 8px; color: var(--text-secondary);">INSTALLED (3)</div>
                    <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
                        <i class="fab fa-python" style="font-size: 24px; color: var(--blue);"></i>
                        <div><div style="font-size:12px; color: var(--text-primary);">Python</div><div style="font-size:10px; color: var(--text-secondary);">IntelliSense (Pylance)</div></div>
                    </div>
                    <div style="display: flex; gap: 8px; margin-bottom: 12px; align-items: center;">
                        <i class="fab fa-react" style="font-size: 24px; color: #61dafb;"></i>
                        <div><div style="font-size:12px; color: var(--text-primary);">ES7+ React/Redux</div><div style="font-size:10px; color: var(--text-secondary);">React snippets</div></div>
                    </div>
                </div>
            `;
        }
    }
}

// Live Preview functionality
function togglePreview() {
    const previewPane = document.getElementById('previewPane');
    const previewResizer = document.getElementById('previewResizer');
    const editorArea = document.querySelector('.editor-area');
    
    // Ensure editorArea is flex row
    editorArea.style.display = 'flex';
    editorArea.style.flexDirection = 'row';
    
    if (previewPane.classList.contains('hidden')) {
        previewPane.classList.remove('hidden');
        previewResizer.classList.remove('hidden');
        // Also open in a new tab as requested
        window.open('./', '_blank');
    } else {
        previewPane.classList.add('hidden');
        previewResizer.classList.add('hidden');
    }
}

// Preview Resizer Logic
const previewResizerEl = document.getElementById('previewResizer');
const editorLeft = document.getElementById('editorLeft');
let isResizingPreview = false;

previewResizerEl.addEventListener('mousedown', (e) => {
    isResizingPreview = true;
    previewResizerEl.classList.add('resizing');
    document.body.style.cursor = 'col-resize';
});

document.addEventListener('mousemove', (e) => {
    if (isResizingPreview) {
        const containerWidth = document.querySelector('.editor-area').getBoundingClientRect().width;
        const newWidth = e.clientX - document.querySelector('.editor-area').getBoundingClientRect().left;
        
        if (newWidth > 300 && newWidth < containerWidth - 300) {
            editorLeft.style.flex = 'none';
            editorLeft.style.width = newWidth + 'px';
            document.getElementById('previewPane').style.flex = '1';
            document.getElementById('previewPane').style.width = 'auto';
        }
    }
});

document.addEventListener('mouseup', () => {
    if (isResizingPreview) {
        isResizingPreview = false;
        previewResizerEl.classList.remove('resizing');
        document.body.style.cursor = 'default';
    }
});

// Double click to open preview
document.querySelector('.sidebar').addEventListener('dblclick', (e) => {
    if(e.target.closest('.tree-item')) {
        const previewPane = document.getElementById('previewPane');
        if (previewPane && previewPane.classList.contains('hidden')) {
            togglePreview();
        }
    }
});
document.querySelector('.tabs-container').addEventListener('dblclick', (e) => {
    const previewPane = document.getElementById('previewPane');
    if (previewPane && previewPane.classList.contains('hidden')) {
        togglePreview();
    }
});

// Toast Notification System
function showToast(message) {
    const toast = document.createElement('div');
    toast.style.position = 'fixed';
    toast.style.bottom = '20px';
    toast.style.right = '20px';
    toast.style.background = 'var(--bg-secondary)';
    toast.style.color = 'var(--text-primary)';
    toast.style.border = '1px solid var(--border-color)';
    toast.style.padding = '12px 16px';
    toast.style.borderRadius = '4px';
    toast.style.boxShadow = '0 4px 12px rgba(0,0,0,0.5)';
    toast.style.zIndex = '10000';
    toast.style.fontFamily = "'Inter', sans-serif";
    toast.style.fontSize = '13px';
    toast.style.display = 'flex';
    toast.style.alignItems = 'center';
    toast.style.gap = '10px';
    toast.style.transform = 'translateX(150%)';
    toast.style.transition = matchMedia('(prefers-reduced-motion: reduce)').matches
        ? 'none'
        : 'transform 250ms cubic-bezier(0.23, 1, 0.32, 1)';
    
    toast.innerHTML = `<i class="fas fa-bell" style="color: var(--accent);"></i> <span>${message}</span>`;
    document.body.appendChild(toast);
    
    // Animate in
    requestAnimationFrame(() => {
        toast.style.transform = 'translateX(0)';
    });
    
    // Animate out and remove
    setTimeout(() => {
        toast.style.transform = 'translateX(150%)';
        setTimeout(() => toast.remove(), 250);
    }, 3000);
}

// Window Controls
function closeWindow() {
    const container = document.querySelector('.main-container');
    const titlebar = document.querySelector('.titlebar');
    
    container.style.transition = 'all 0.6s cubic-bezier(0.68, -0.55, 0.27, 1.55)';
    container.style.transform = 'scale(0) rotate(720deg)';
    container.style.opacity = '0';
    
    titlebar.style.transition = 'all 0.6s ease';
    titlebar.style.transform = 'translateY(-100%)';
    
    showToast("You can't escape my portfolio that easily! Reloading...");
    
    setTimeout(() => {
        location.reload();
    }, 3000);
}

function minimizeWindow() {
    const container = document.querySelector('.main-container');
    container.style.transition = 'transform 250ms cubic-bezier(0.23, 1, 0.32, 1)';
    container.style.transform = 'translateY(100vh)';
    
    showToast("Wait, where did it go? Oh right, this is just a website! Bring it back!");
    
    setTimeout(() => {
        container.style.transition = 'transform 250ms cubic-bezier(0.23, 1, 0.32, 1)';
        container.style.transform = 'translateY(0)';
    }, 2500);
}

function maximizeWindow() {
    if (!document.fullscreenElement) {
        document.documentElement.requestFullscreen().catch(err => {
            console.log(`Error attempting to enable fullscreen: ${err.message}`);
        });
    } else {
        if (document.exitFullscreen) {
            document.exitFullscreen();
        }
    }
}

// Menus
function menuAction(menu) {
    if (menu === 'Run') {
        // Confetti!
        if (typeof confetti === 'function') {
            confetti({
                particleCount: 150,
                spread: 70,
                origin: { y: 0.1 }
            });
        }
        setTimeout(() => {
            showToast("Compilation Successful! Zero bugs found in Abhinay's code! 🎉");
        }, 500);
    } else if (menu === 'File') {
        const sidebar = document.getElementById('sidebar');
        sidebar.classList.toggle('hidden');
        document.getElementById('sidebarResizer').classList.toggle('hidden');
    } else if (menu === 'View') {
        const isDark = document.documentElement.style.getPropertyValue('--bg-primary') === '';
        if (isDark) {
            document.documentElement.style.setProperty('--bg-primary', '#ffffff');
            document.documentElement.style.setProperty('--bg-secondary', '#f3f3f3');
            document.documentElement.style.setProperty('--bg-tertiary', '#e8e8e8');
            document.documentElement.style.setProperty('--bg-sidebar', '#f3f3f3');
            document.documentElement.style.setProperty('--bg-tab-active', '#ffffff');
            document.documentElement.style.setProperty('--bg-tab-inactive', '#ececec');
            document.documentElement.style.setProperty('--text-primary', '#333333');
            document.documentElement.style.setProperty('--text-secondary', '#666666');
            document.documentElement.style.setProperty('--text-bright', '#000000');
            document.documentElement.style.setProperty('--bg-terminal', '#f8f8f8');
        } else {
            document.documentElement.style.cssText = '';
        }
    } else if (menu === 'Edit') {
        document.getElementById('editorContent').innerHTML = '<div style="padding: 40px; font-size: 24px; text-align: center; color: var(--accent);">Editing in progress by an invisible AI... 🤖</div>';
        setTimeout(() => renderContent(), 2000);
    } else if (menu === 'Go') {
        window.open('./', '_blank');    } else if (menu === 'Help') {
        showToast('Tip: click the files in the Explorer, or ask Copilot anything about Abhinay.');
    }
}


// Activity bar popover menus (Accounts / Settings)
function closeActivityMenu() {
    const m = document.getElementById('activityMenu');
    if (m) m.remove();
}

function openActivityMenu(anchor, kind) {
    const existing = document.getElementById('activityMenu');
    const reopen = existing && existing.dataset.kind === kind;
    closeActivityMenu();
    if (reopen) return;

    const isHidden = id => document.getElementById(id).classList.contains('hidden');
    const items = kind === 'accounts' ? [
        { head: ['Abhinay Kalkhanday', 'Software Engineer · Jaipur, IN'] },
        { icon: 'fab fa-github', label: 'GitHub', href: 'https://github.com/Abhinay-kal' },
        { icon: 'fab fa-linkedin', label: 'LinkedIn', href: 'https://www.linkedin.com/in/abhinay-kalkhanday' },
        { icon: 'fas fa-envelope', label: 'Email me', href: 'mailto:abhinay2003kalkhanday@gmail.com' },
        { icon: 'fas fa-file-pdf', label: 'Download résumé', href: 'Abhinay_Kalkhanday_Resume.pdf', download: true },
    ] : [
        { head: ['Settings', 'Customize this workspace'] },
        { icon: 'fas fa-circle-half-stroke', label: 'Toggle light / dark theme', run: () => menuAction('View') },
        { icon: 'fas fa-folder-tree', label: 'Sidebar', state: !isHidden('sidebar'), run: () => menuAction('File') },
        { icon: 'fas fa-terminal', label: 'Terminal panel', state: !isHidden('terminalPanel'), run: toggleTerminal },
        { icon: 'fas fa-columns', label: 'Live preview', run: togglePreview },
        { icon: 'fas fa-up-right-and-down-left-from-center', label: 'Full screen', run: maximizeWindow },
    ];

    const menu = document.createElement('div');
    menu.id = 'activityMenu';
    menu.className = 'activity-menu';
    menu.dataset.kind = kind;
    items.forEach(it => {
        if (it.head) {
            menu.insertAdjacentHTML('beforeend', `<div class="activity-menu-head"><strong>${it.head[0]}</strong><span>${it.head[1]}</span></div>`);
            return;
        }
        const el = document.createElement(it.href ? 'a' : 'div');
        el.className = 'activity-menu-item';
        if (it.href) {
            el.href = it.href;
            if (!it.href.startsWith('mailto:') && !it.download) { el.target = '_blank'; el.rel = 'noopener'; }
            if (it.download) el.setAttribute('download', '');
        }
        el.innerHTML = `<i class="${it.icon}"></i><span>${it.label}</span>` +
            (it.state !== undefined ? `<span class="state">${it.state ? 'On' : 'Off'}</span>` : '');
        el.addEventListener('click', () => { if (it.run) it.run(); closeActivityMenu(); });
        menu.appendChild(el);
    });
    document.body.appendChild(menu);

    const r = anchor.getBoundingClientRect();
    menu.style.left = (r.right + 6) + 'px';
    menu.style.bottom = Math.max(8, window.innerHeight - r.bottom) + 'px';
    event.stopPropagation();
}

document.addEventListener('click', e => {
    if (!e.target.closest('#activityMenu') && !e.target.closest('.activity-bottom')) closeActivityMenu();
});
document.addEventListener('keydown', e => { if (e.key === 'Escape') closeActivityMenu(); });

// Keyboard access for what is still a clickable div or span (tabs, menu items made here)
const CLICKABLE = '[onclick]:not(button):not(a):not(input):not(textarea), .tab, div.activity-menu-item';

function makeFocusable() {
    document.querySelectorAll(CLICKABLE).forEach(el => {
        if (el.hasAttribute('tabindex')) return;
        el.tabIndex = 0;
        el.setAttribute('role', 'button');
        if (!el.textContent.trim() && el.title) el.setAttribute('aria-label', el.title);
        if (el.classList.contains('tab-close')) el.setAttribute('aria-label', 'Close tab');
    });
}

document.addEventListener('keydown', e => {
    if ((e.key !== 'Enter' && e.key !== ' ') || !e.target.matches(CLICKABLE)) return;
    e.preventDefault();
    e.target.click();
});

new MutationObserver(makeFocusable).observe(document.body, { childList: true, subtree: true });
makeFocusable();
