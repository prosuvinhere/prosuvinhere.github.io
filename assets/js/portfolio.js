/* ==========================================================================
   SUVIN SINGH — IMMERSIVE SPATIAL ENGINE (portfolio.js)
   Ambient Flow-Field Canvas, Specular 3D Physics, Live SVG Architecture
   Topology, Sticky Career Scrollytelling, Live IST Telemetry & Command Bar
   ========================================================================== */

(function () {
	'use strict';

	const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

	/* ----------------------------------------------------------------------
	   1. AMBIENT OPTICAL FLOW-FIELD & SCROLL-VELOCITY CANVAS
	   ---------------------------------------------------------------------- */
	const canvas = document.getElementById('ambient-canvas');
	if (canvas && !prefersReducedMotion) {
		const ctx = canvas.getContext('2d');
		let w = (canvas.width = window.innerWidth);
		let h = (canvas.height = window.innerHeight);

		const pointer = { x: w * 0.5, y: h * 0.35, vx: 0, vy: 0 };
		let scrollVelocity = 0;
		let lastScrollY = window.scrollY;

		window.addEventListener('resize', () => {
			w = canvas.width = window.innerWidth;
			h = canvas.height = window.innerHeight;
		});

		window.addEventListener('mousemove', (e) => {
			pointer.vx = (e.clientX - pointer.x) * 0.08;
			pointer.vy = (e.clientY - pointer.y) * 0.08;
			pointer.x = e.clientX;
			pointer.y = e.clientY;
		});

		window.addEventListener(
			'scroll',
			() => {
				const dy = window.scrollY - lastScrollY;
				scrollVelocity = Math.max(-18, Math.min(18, dy * 0.22));
				lastScrollY = window.scrollY;
			},
			{ passive: true }
		);

		const COUNT = Math.min(58, Math.floor((w * h) / 26000));
		const particles = Array.from({ length: COUNT }, (_, i) => ({
			x: Math.random() * w,
			y: Math.random() * h,
			z: 0.35 + Math.random() * 0.65,
			vx: (Math.random() - 0.5) * 0.28,
			vy: (Math.random() - 0.5) * 0.28,
			r: 0.9 + Math.random() * 1.4,
			tint: i % 4 === 0 ? '125, 211, 252' : '244, 246, 251'
		}));

		function renderAmbient() {
			ctx.clearRect(0, 0, w, h);
			scrollVelocity *= 0.92;

			for (let i = 0; i < particles.length; i++) {
				const p = particles[i];
				p.x += p.vx + pointer.vx * 0.015 * p.z;
				p.y += p.vy - scrollVelocity * 0.35 * p.z;

				if (p.x < -20) p.x = w + 20;
				if (p.x > w + 20) p.x = -20;
				if (p.y < -20) p.y = h + 20;
				if (p.y > h + 20) p.y = -20;

				const dxP = p.x - pointer.x;
				const dyP = p.y - pointer.y;
				const distP = Math.sqrt(dxP * dxP + dyP * dyP);
				const proximityBoost = distP < 240 ? (1 - distP / 240) * 0.35 : 0;

				ctx.beginPath();
				ctx.arc(p.x, p.y, p.r * p.z, 0, Math.PI * 2);
				ctx.fillStyle = `rgba(${p.tint}, ${0.18 * p.z + proximityBoost})`;
				ctx.fill();

				for (let j = i + 1; j < particles.length; j++) {
					const p2 = particles[j];
					const dx = p.x - p2.x;
					const dy = p.y - p2.y;
					const d = Math.sqrt(dx * dx + dy * dy);
					if (d < 145) {
						const alpha = (1 - d / 145) * 0.085 * p.z;
						ctx.beginPath();
						ctx.moveTo(p.x, p.y);
						ctx.lineTo(p2.x, p2.y);
						ctx.strokeStyle = `rgba(125, 211, 252, ${alpha})`;
						ctx.lineWidth = 0.8;
						ctx.stroke();
					}
				}
			}

			pointer.vx *= 0.9;
			pointer.vy *= 0.9;
			requestAnimationFrame(renderAmbient);
		}
		renderAmbient();
	}

	/* ----------------------------------------------------------------------
	   2. LIVE HYDERABAD IST CLOCK, SCROLL SCRUBBER & SECTION SPY
	   ---------------------------------------------------------------------- */
	const clockEl = document.getElementById('hyd-clock');
	function updateClock() {
		if (!clockEl) return;
		try {
			const timeStr = new Intl.DateTimeFormat('en-IN', {
				timeZone: 'Asia/Kolkata',
				hour: '2-digit',
				minute: '2-digit',
				hour12: false
			}).format(new Date());
			clockEl.textContent = `HYD · ${timeStr} IST`;
		} catch (_) {
			clockEl.textContent = 'HYD · IN';
		}
	}
	updateClock();
	setInterval(updateClock, 30000);

	const scrollHairline = document.getElementById('scroll-hairline');
	const sections = document.querySelectorAll('section[id]');
	const navLinks = document.querySelectorAll('.nav-links a');

	window.addEventListener(
		'scroll',
		() => {
			const top = window.scrollY;
			const max = document.documentElement.scrollHeight - window.innerHeight;
			if (scrollHairline && max > 0) {
				scrollHairline.style.width = `${(top / max) * 100}%`;
			}

			let activeId = 'overview';
			sections.forEach((sec) => {
				if (top + 220 >= sec.offsetTop) {
					activeId = sec.getAttribute('id');
				}
			});
			navLinks.forEach((a) => {
				a.classList.toggle('active', a.getAttribute('href') === `#${activeId}`);
			});
		},
		{ passive: true }
	);

	/* ----------------------------------------------------------------------
	   3. SPECULAR BORDER TRACKING, 3D TILT MONOLITH & MAGNETIC BUTTONS
	   ---------------------------------------------------------------------- */
	document.querySelectorAll('.specular-card').forEach((card) => {
		card.addEventListener('mousemove', (e) => {
			const rect = card.getBoundingClientRect();
			const x = e.clientX - rect.left;
			const y = e.clientY - rect.top;
			card.style.setProperty('--mx', `${x}px`);
			card.style.setProperty('--my', `${y}px`);

			if (!prefersReducedMotion && card.hasAttribute('data-tilt')) {
				const rx = ((y / rect.height) - 0.5) * -5;
				const ry = ((x / rect.width) - 0.5) * 5;
				card.style.transform = `perspective(1000px) rotateX(${rx.toFixed(2)}deg) rotateY(${ry.toFixed(2)}deg)`;
			}
		});

		card.addEventListener('mouseleave', () => {
			if (card.hasAttribute('data-tilt')) {
				card.style.transform = 'perspective(1000px) rotateX(0deg) rotateY(0deg)';
			}
		});
	});

	if (!prefersReducedMotion) {
		document.querySelectorAll('.btn-magnetic').forEach((btn) => {
			btn.addEventListener('mousemove', (e) => {
				const r = btn.getBoundingClientRect();
				const dx = (e.clientX - (r.left + r.width / 2)) * 0.16;
				const dy = (e.clientY - (r.top + r.height / 2)) * 0.16;
				btn.style.transform = `translate(${dx.toFixed(1)}px, ${dy.toFixed(1)}px)`;
			});
			btn.addEventListener('mouseleave', () => {
				btn.style.transform = 'translate(0px, 0px)';
			});
		});
	}

	/* ----------------------------------------------------------------------
	   4. SCROLL CHOREOGRAPHY & ANIMATED BENCHMARK COUNTERS
	   ---------------------------------------------------------------------- */
	const revealEls = document.querySelectorAll('.reveal-up');
	const revealObs = new IntersectionObserver(
		(entries) => {
			entries.forEach((entry) => {
				if (entry.isIntersecting) {
					entry.target.classList.add('in-view');
				}
			});
		},
		{ threshold: 0.12, rootMargin: '0px 0px -30px 0px' }
	);
	revealEls.forEach((el) => revealObs.observe(el));

	const counters = document.querySelectorAll('[data-target]');
	const counterObs = new IntersectionObserver(
		(entries, obs) => {
			entries.forEach((entry) => {
				if (!entry.isIntersecting) return;
				const el = entry.target;
				const target = parseFloat(el.getAttribute('data-target'));
				const prefix = el.getAttribute('data-prefix') || '';
				const suffix = el.getAttribute('data-suffix') || '';
				const decimals = parseInt(el.getAttribute('data-decimals') || '0', 10);
				const dur = 1400;
				const t0 = performance.now();

				function step(now) {
					const p = Math.min((now - t0) / dur, 1);
					const ease = 1 - Math.pow(1 - p, 4);
					el.textContent = `${prefix}${(target * ease).toFixed(decimals)}${suffix}`;
					if (p < 1) requestAnimationFrame(step);
				}
				requestAnimationFrame(step);
				obs.unobserve(el);
			});
		},
		{ threshold: 0.4 }
	);
	counters.forEach((c) => counterObs.observe(c));

	/* ----------------------------------------------------------------------
	   5. INTERACTIVE LIVE SVG ARCHITECTURE TOPOLOGY
	   ---------------------------------------------------------------------- */
	const topologies = {
		deloitte: {
			sla: '● LIVE THROUGHPUT: 5TB+ / DAY · 99.9% SLA',
			stages: [
				{
					num: 'STAGE 01 · INGEST',
					title: 'Enterprise ERP Core',
					stack: 'SAP ERP · Oracle ERP · AWS S3',
					heading: '01 — High-Throughput Enterprise ERP Ingestion',
					copy: 'Extracts 5TB+ of daily financial and operational records across SAP and Oracle ERP instances into partitioned AWS S3 raw landing zones with automated schema validation.',
					kpi1Val: '5TB+ / Day',
					kpi1Lbl: 'Daily Financial Volume',
					kpi2Val: 'SAP + Oracle',
					kpi2Lbl: 'Unified ERP Sources'
				},
				{
					num: 'STAGE 02 · COMPUTE',
					title: 'AWS & Spark Cluster',
					stack: 'Databricks · PySpark · Delta Lake',
					heading: '02 — Distributed Lakehouse Compute on AWS',
					copy: 'Spearheaded migration of legacy on-premise workloads to AWS cloud architecture, tuning Databricks cluster compute policies to cut pipeline latency by 65% and save $45,000+ annually.',
					kpi1Val: '-65% Latency',
					kpi1Lbl: 'Compute Acceleration',
					kpi2Val: '$45,000+/yr',
					kpi2Lbl: 'Cloud Spend Saved'
				},
				{
					num: 'STAGE 03 · MODEL',
					title: 'Dimensional ELT',
					stack: 'dbt · Snowflake · Data Quality',
					heading: '03 — Fault-Tolerant dbt & Snowflake Transformations',
					copy: 'Architected modular Star and Snowflake dimensional models in dbt and Snowflake guarded by automated data quality checks, raising end-to-end accuracy to 99.9% across 150+ teams.',
					kpi1Val: '99.9% SLA',
					kpi1Lbl: 'End-to-End Accuracy',
					kpi2Val: '150+ Teams',
					kpi2Lbl: 'Lakehouse Consumers'
				},
				{
					num: 'STAGE 04 · SERVE',
					title: 'Semantic BI Marts',
					stack: 'Power BI · Tableau · Marts',
					heading: '04 — Executive Power BI Semantic Layer',
					copy: 'Built optimized Power BI semantic models backed by dimensional data marts, eliminating manual spreadsheet reporting and reclaiming 20+ stakeholder hours every week.',
					kpi1Val: '20+ hrs/wk',
					kpi1Lbl: 'Stakeholder Time Saved',
					kpi2Val: 'Zero Manual',
					kpi2Lbl: 'Automated Reporting'
				}
			]
		},
		audit: {
			sla: '● ISOLATED OLAP: 5M+ ROWS · $0 CLOUD INGRESS',
			stages: [
				{
					num: 'STAGE 01 · STORAGE',
					title: 'Confidential Ledger',
					stack: 'AWS S3 · Parquet · Isolated VPC',
					heading: '01 — Sovereign Financial Transaction Storage',
					copy: 'Manages 5M+ rows of confidential financial audit records in columnar Parquet partitions with strict network isolation so sensitive records never incur public cloud API ingress.',
					kpi1Val: '5M+ Rows',
					kpi1Lbl: 'Audit Ledger Scale',
					kpi2Val: '$0 Ingress',
					kpi2Lbl: 'Zero Cloud Egress Fees'
				},
				{
					num: 'STAGE 02 · OLAP',
					title: 'In-Process Vector SQL',
					stack: 'DuckDB · Python · Columnar',
					heading: '02 — DuckDB Vectorized Local Compute Engine',
					copy: 'Executes vectorized analytical SQL queries directly over multi-million row columnar files in-process with DuckDB, slashing analytical query latency by 60%.',
					kpi1Val: '-60% Latency',
					kpi1Lbl: 'Query Speedup',
					kpi2Val: 'In-Process',
					kpi2Lbl: 'Vectorized OLAP'
				},
				{
					num: 'STAGE 03 · AI AUDIT',
					title: 'Local LLM Anomaly',
					stack: 'Local LLMs · Embeddings',
					heading: '03 — Privacy-Preserving Local LLM Anomaly Detection',
					copy: 'Pairs local large language models with structured DuckDB aggregations to flag anomalous financial entries and invoice discrepancies with 100% data privacy.',
					kpi1Val: '100% Private',
					kpi1Lbl: 'On-Node LLM Inference',
					kpi2Val: 'Automated',
					kpi2Lbl: 'Anomaly Triage'
				},
				{
					num: 'STAGE 04 · RUNTIME',
					title: 'Docker Microservices',
					stack: 'Docker · FastAPI · CI/CD',
					heading: '04 — Containerized Audit Microservice Mesh',
					copy: 'Packages anomaly scoring and audit reporting into reproducible Docker microservices deployable across air-gapped or hybrid enterprise environments.',
					kpi1Val: 'Dockerized',
					kpi1Lbl: 'Portable Deployment',
					kpi2Val: '60% Faster',
					kpi2Lbl: 'Audit Turnaround'
				}
			]
		},
		market: {
			sla: '● STREAMING DAGs: 1,000+ DAILY · <1s P99 LATENCY',
			stages: [
				{
					num: 'STAGE 01 · COLLECT',
					title: 'Distributed REST Feeds',
					stack: 'REST APIs · Python · Backoff',
					heading: '01 — Continuous Market Listing Collectors',
					copy: 'Streams continuous pricing, inventory, and market intelligence updates across 1,000+ daily listings with automated retry and rate-limit resilience.',
					kpi1Val: '1,000+ / Day',
					kpi1Lbl: 'Live Listings Ingested',
					kpi2Val: 'Continuous',
					kpi2Lbl: 'Streaming Cadence'
				},
				{
					num: 'STAGE 02 · ORCHESTRATE',
					title: 'Apache Airflow DAGs',
					stack: 'Apache Airflow · Python · SQL',
					heading: '02 — Automated Apache Airflow Orchestration',
					copy: 'Schedules idempotent ingestion, deduplication, and schema enrichment DAGs in Apache Airflow with automated SLA monitoring.',
					kpi1Val: 'Airflow DAGs',
					kpi1Lbl: 'Zero-Touch Scheduling',
					kpi2Val: 'Idempotent',
					kpi2Lbl: 'Fault-Tolerant Retries'
				},
				{
					num: 'STAGE 03 · ACCELERATE',
					title: 'Redis Hot Cache',
					stack: 'Redis · Indexed Querying',
					heading: '03 — Low-Latency Redis Caching & Indexing',
					copy: 'Integrates an in-memory Redis caching tier and composite indexed query patterns, effortlessly absorbing a 300% concurrent traffic spike.',
					kpi1Val: '300% Spike',
					kpi1Lbl: 'Concurrent Load Sustained',
					kpi2Val: 'In-Memory',
					kpi2Lbl: 'Redis Hot Keys'
				},
				{
					num: 'STAGE 04 · SERVE',
					title: 'Sub-Second API',
					stack: 'FastAPI · Streamlit',
					heading: '04 — Real-Time Market Intelligence Delivery',
					copy: 'Serves live market comparisons and historical trend queries to downstream consumers with sub-second response times under peak load.',
					kpi1Val: '< 1 Second',
					kpi1Lbl: 'Sub-Second Response',
					kpi2Val: 'Real-Time',
					kpi2Lbl: 'Analytics Visibility'
				}
			]
		}
	};

	let activeTopo = 'deloitte';
	let activeStage = 0;

	const stagesContainer = document.getElementById('topology-stages');
	const slaEl = document.getElementById('topology-sla');
	const dHeading = document.getElementById('drawer-heading');
	const dCopy = document.getElementById('drawer-copy');
	const dKpi1Val = document.getElementById('drawer-kpi1-val');
	const dKpi1Lbl = document.getElementById('drawer-kpi1-lbl');
	const dKpi2Val = document.getElementById('drawer-kpi2-val');
	const dKpi2Lbl = document.getElementById('drawer-kpi2-lbl');
	const activeNodePulse = document.getElementById('svg-active-marker');

	const nodeXCoords = [125, 375, 625, 875];

	function renderTopology() {
		if (!stagesContainer) return;
		const t = topologies[activeTopo];
		if (slaEl) slaEl.textContent = t.sla;

		stagesContainer.innerHTML = t.stages
			.map(
				(s, idx) => `
			<button type="button" class="stage-node ${idx === activeStage ? 'active' : ''}" data-stage="${idx}">
				<div class="stage-node-num">
					<span>${s.num}</span>
					<span>${idx === activeStage ? '●' : '○'}</span>
				</div>
				<div class="stage-node-title">${s.title}</div>
				<div class="stage-node-stack">${s.stack}</div>
			</button>
		`
			)
			.join('');

		const cur = t.stages[activeStage];
		if (dHeading) dHeading.textContent = cur.heading;
		if (dCopy) dCopy.textContent = cur.copy;
		if (dKpi1Val) dKpi1Val.textContent = cur.kpi1Val;
		if (dKpi1Lbl) dKpi1Lbl.textContent = cur.kpi1Lbl;
		if (dKpi2Val) dKpi2Val.textContent = cur.kpi2Val;
		if (dKpi2Lbl) dKpi2Lbl.textContent = cur.kpi2Lbl;
		if (activeNodePulse) {
			activeNodePulse.setAttribute('cx', String(nodeXCoords[activeStage]));
		}

		stagesContainer.querySelectorAll('.stage-node').forEach((btn) => {
			btn.addEventListener('click', () => {
				activeStage = parseInt(btn.getAttribute('data-stage'), 10);
				renderTopology();
			});
		});
	}

	document.querySelectorAll('.arch-pill').forEach((pill) => {
		pill.addEventListener('click', () => {
			document.querySelectorAll('.arch-pill').forEach((p) => p.classList.remove('active'));
			pill.classList.add('active');
			activeTopo = pill.getAttribute('data-topo');
			activeStage = 0;
			renderTopology();
		});
	});

	renderTopology();

	/* ----------------------------------------------------------------------
	   6. STICKY SCROLLYTELLING CAREER HUD UPDATER
	   ---------------------------------------------------------------------- */
	const hudIndex = document.getElementById('hud-index');
	const hudCompany = document.getElementById('hud-company');
	const hudMetricBig = document.getElementById('hud-metric-big');
	const hudMetricDesc = document.getElementById('hud-metric-desc');
	const expArticles = document.querySelectorAll('.exp-article[data-hud-company]');

	if (expArticles.length && hudCompany) {
		const expObserver = new IntersectionObserver(
			(entries) => {
				entries.forEach((entry) => {
					if (entry.isIntersecting) {
						const el = entry.target;
						if (hudIndex) hudIndex.textContent = el.getAttribute('data-hud-idx');
						if (hudCompany) hudCompany.textContent = el.getAttribute('data-hud-company');
						if (hudMetricBig) hudMetricBig.textContent = el.getAttribute('data-hud-metric');
						if (hudMetricDesc) hudMetricDesc.textContent = el.getAttribute('data-hud-desc');
					}
				});
			},
			{ threshold: 0.45 }
		);
		expArticles.forEach((art) => expObserver.observe(art));
	}

	/* ----------------------------------------------------------------------
	   7. INTERACTIVE ECOSYSTEM SKILL MATRIX
	   ---------------------------------------------------------------------- */
	const domainBtns = document.querySelectorAll('.domain-btn');
	const matrixTags = document.querySelectorAll('.matrix-tag');
	const matrixCaption = document.getElementById('matrix-context-caption');

	const domainContexts = {
		all: 'Showing all 25 production technologies across Deloitte, Prorigo Software, Toshiba Mitsubishi-EIC, and Lakehouse engineering projects.',
		cloud: 'Data Engineering & Cloud: Used to process 5TB+/day ERP workloads at Deloitte and cut AWS pipeline latency by 65%.',
		storage: 'Languages & OLAP Storage: Powering 5M+ row local DuckDB financial audits and 300% traffic-spike Redis caching.',
		devops: 'DevOps & Infrastructure: Containerizing enterprise NLP engines (83% faster ticket resolution) and CI/CD data deployments.',
		bi: 'Enterprise Systems & BI: Integrating SAP & Oracle ERP into semantic Power BI data marts reclaiming 20+ stakeholder hours/week.'
	};

	function setSkillDomain(domain) {
		matrixTags.forEach((tag) => {
			const d = tag.getAttribute('data-cat');
			tag.classList.toggle('lit', domain === 'all' || d === domain);
		});
		if (matrixCaption) {
			matrixCaption.textContent = domainContexts[domain] || domainContexts.all;
		}
	}

	domainBtns.forEach((btn) => {
		btn.addEventListener('click', () => {
			domainBtns.forEach((b) => b.classList.remove('active'));
			btn.classList.add('active');
			setSkillDomain(btn.getAttribute('data-domain'));
		});
	});
	setSkillDomain('cloud');

	/* ----------------------------------------------------------------------
	   8. TOAST, CLIPBOARD, COMMAND PALETTE (⌘K) & RESUME MODAL
	   ---------------------------------------------------------------------- */
	const toastEl = document.getElementById('toast-pill');
	let toastTimer = null;

	function showToast(message) {
		if (!toastEl) return;
		toastEl.textContent = message;
		toastEl.classList.add('visible');
		clearTimeout(toastTimer);
		toastTimer = setTimeout(() => toastEl.classList.remove('visible'), 2600);
	}

	window.copyToClipboard = function (value, label) {
		if (navigator.clipboard) {
			navigator.clipboard.writeText(value).then(() => {
				showToast(`${label} copied to clipboard`);
			});
		}
	};

	const cmdModal = document.getElementById('cmd-modal');
	const cmdSearch = document.getElementById('cmd-search');
	const resumeModal = document.getElementById('resume-modal');

	window.openResumeDrawer = function () {
		if (resumeModal) resumeModal.classList.add('open');
	};

	window.closeResumeDrawer = function () {
		if (resumeModal) resumeModal.classList.remove('open');
	};

	function setCmdOpen(open) {
		if (!cmdModal) return;
		cmdModal.classList.toggle('open', open);
		if (open && cmdSearch) {
			cmdSearch.value = '';
			filterCmd('');
			setTimeout(() => cmdSearch.focus(), 40);
		}
	}

	const cmdBtn = document.getElementById('cmd-trigger');
	if (cmdBtn) cmdBtn.addEventListener('click', () => setCmdOpen(true));

	window.addEventListener('keydown', (e) => {
		if ((e.metaKey || e.ctrlKey) && e.key.toLowerCase() === 'k') {
			e.preventDefault();
			setCmdOpen(!cmdModal.classList.contains('open'));
		} else if (e.key === 'Escape') {
			setCmdOpen(false);
			window.closeResumeDrawer();
		}
	});

	if (cmdModal) {
		cmdModal.addEventListener('click', (e) => {
			if (e.target === cmdModal) setCmdOpen(false);
		});
	}
	if (resumeModal) {
		resumeModal.addEventListener('click', (e) => {
			if (e.target === resumeModal) window.closeResumeDrawer();
		});
	}

	function filterCmd(q) {
		const lower = q.toLowerCase();
		document.querySelectorAll('.cmd-opt').forEach((item) => {
			item.style.display = item.textContent.toLowerCase().includes(lower) ? 'flex' : 'none';
		});
	}

	if (cmdSearch) {
		cmdSearch.addEventListener('input', () => filterCmd(cmdSearch.value));
	}

	document.querySelectorAll('.cmd-opt').forEach((opt) => {
		opt.addEventListener('click', () => {
			const act = opt.getAttribute('data-act');
			const val = opt.getAttribute('data-val');
			setCmdOpen(false);
			if (act === 'jump' && val) {
				const target = document.querySelector(val);
				if (target) target.scrollIntoView({ behavior: 'smooth' });
			} else if (act === 'resume') {
				window.openResumeDrawer();
			} else if (act === 'copy-email') {
				window.copyToClipboard('suvinsingh.work@gmail.com', 'Email');
			} else if (act === 'copy-phone') {
				window.copyToClipboard('+91-8830545823', 'Phone number');
			} else if (act === 'url' && val) {
				window.open(val, '_blank', 'noopener');
			}
		});
	});

	/* ----------------------------------------------------------------------
	   9. CONTACT FORM SUBMISSION
	   ---------------------------------------------------------------------- */
	const form = document.getElementById('immersive-contact-form');
	if (form) {
		form.addEventListener('submit', async (e) => {
			e.preventDefault();
			const btn = form.querySelector('button[type="submit"]');
			const orig = btn ? btn.textContent : 'Send Message';
			if (btn) {
				btn.disabled = true;
				btn.textContent = 'Transmitting...';
			}
			try {
				const res = await fetch('https://api.web3forms.com/submit', {
					method: 'POST',
					body: new FormData(form)
				});
				if (res.ok) {
					showToast('Message delivered — Suvin will reply shortly');
					form.reset();
				} else {
					showToast('Submission issue — please email suvinsingh.work@gmail.com');
				}
			} catch (_) {
				showToast('Network error — please email suvinsingh.work@gmail.com');
			} finally {
				if (btn) {
					btn.disabled = false;
					btn.textContent = orig;
				}
			}
		});
	}
})();
