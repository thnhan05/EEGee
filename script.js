/**
 * ============================================================================
 * EEGEE — ULTRA-PREMIUM INTERACTIVE PITCH DECK & LIVE DEMO APP
 * Modular JavaScript Engine (Full English Edition)
 * ============================================================================
 */

document.addEventListener('DOMContentLoaded', () => {
  console.log('🧠 EEGee Engine initializing...');
  
  // App Global State
  const AppState = {
    currentTab: 'pitchdeck', // 'pitchdeck' | 'livedemo'
    bgkModeActive: false,
    bgkStep: 0,
    eegConnected: false,
    sessionActive: false,
    sessionPaused: false,
    sessionTimeSeconds: 0,
    sessionTimerInterval: null,
    
    // EEG Simulation Metrics
    focusScore: 85,
    fatigueLevel: 20,
    attentionLevel: 88,
    confidenceScore: 91,
    cognitiveState: 'FOCUSED', // 'FOCUSED' | 'DISTRACTED' | 'FATIGUED'
    
    brainBands: {
      alpha: 72,
      beta: 84,
      theta: 35,
      gamma: 58
    },
    
    // History data for summary charts
    focusHistory: [],
    
    // 60-Second BGK Demo State
    demo60sRunning: false,
    demo60sTimer: 0,
    demo60sInterval: null
  };

  // --------------------------------------------------------------------------
  // 1. INITIALIZATION DISPATCHER
  // --------------------------------------------------------------------------
  initNavigation();
  initPitchDeck();
  initDemo();
  initEEGSimulation();
  initFocusScore();
  initSessionTimer();
  initCharts();
  initBGKMode();
  initQuickDemo();
  initAIInsights();

  // --------------------------------------------------------------------------
  // 2. NAVIGATION MODULE (initNavigation)
  // --------------------------------------------------------------------------
  function initNavigation() {
    const pitchTabBtn = document.getElementById('pitchTabBtn');
    const demoTabBtn = document.getElementById('demoTabBtn');
    const pitchDeckTab = document.getElementById('pitchDeckTab');
    const liveDemoTab = document.getElementById('liveDemoTab');
    const navCtaBtn = document.getElementById('navCtaBtn');
    const heroLiveDemoBtn = document.getElementById('heroLiveDemoBtn');
    const prodTryDemoBtn = document.getElementById('prodTryDemoBtn');
    const prodLaunchBtn = document.getElementById('prodLaunchBtn');
    const closingDemoBtn = document.getElementById('closingDemoBtn');
    const mobileToggleBtn = document.getElementById('mobileToggleBtn');
    const navTabs = document.getElementById('navTabs');

    function switchTab(targetTab) {
      AppState.currentTab = targetTab;
      
      if (targetTab === 'pitchdeck') {
        pitchTabBtn.classList.add('active');
        demoTabBtn.classList.remove('active');
        pitchDeckTab.classList.add('active-tab');
        liveDemoTab.classList.remove('active-tab');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      } else {
        demoTabBtn.classList.add('active');
        pitchTabBtn.classList.remove('active');
        liveDemoTab.classList.add('active-tab');
        pitchDeckTab.classList.remove('active-tab');
        window.scrollTo({ top: 0, behavior: 'smooth' });
      }
    }

    pitchTabBtn?.addEventListener('click', () => switchTab('pitchdeck'));
    demoTabBtn?.addEventListener('click', () => switchTab('livedemo'));
    navCtaBtn?.addEventListener('click', () => switchTab('livedemo'));
    heroLiveDemoBtn?.addEventListener('click', () => switchTab('livedemo'));
    prodTryDemoBtn?.addEventListener('click', () => switchTab('livedemo'));
    prodLaunchBtn?.addEventListener('click', () => switchTab('livedemo'));
    closingDemoBtn?.addEventListener('click', () => switchTab('livedemo'));

    // Mobile nav toggle
    mobileToggleBtn?.addEventListener('click', () => {
      navTabs.classList.toggle('mobile-open');
    });

    // Quick scroll nav active highlighting
    const quickLinks = document.querySelectorAll('.quick-link');
    window.addEventListener('scroll', () => {
      if (AppState.currentTab !== 'pitchdeck') return;
      const sections = document.querySelectorAll('#pitchDeckTab section');
      let currentSectionId = 'hero';
      
      sections.forEach(sec => {
        const top = sec.offsetTop - 130;
        if (window.scrollY >= top) {
          currentSectionId = sec.id;
        }
      });

      quickLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${currentSectionId}`);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 3. PITCH DECK MODULE (initPitchDeck)
  // --------------------------------------------------------------------------
  function initPitchDeck() {
    // Hero Neural Canvas Background
    initNeuralCanvas('heroNeuralCanvas');
    initNeuralCanvas('closingNeuralCanvas');

    // How It Works Pipeline Tooltips (Full English)
    const pipelineData = {
      eeg: {
        badge: 'STEP 01',
        title: 'EEG HEADSET HARDWARE',
        desc: 'Captures real-time 8-channel EEG brainwave signals via high-grade dry electrodes at 256Hz sampling frequency over Bluetooth 5.2.',
        tags: ['8 EEG Channels', 'Dry Electrodes', 'Low Latency Bluetooth 5.2']
      },
      signal: {
        badge: 'STEP 02',
        title: 'SIGNAL PROCESSING & FILTERING',
        desc: 'Band-pass filtering (1-50Hz) and Notch filtering eliminate 50Hz electrical grid noise and muscle artifacts.',
        tags: ['Band-pass Filter', 'Notch Filter', 'Noise Removal']
      },
      feature: {
        badge: 'STEP 03',
        title: 'FEATURE EXTRACTION',
        desc: 'Extracts Power Spectral Density (PSD) across Alpha, Beta, Theta, and Gamma frequency bands in real time.',
        tags: ['Power Spectral Density', 'Wavelet Transform', 'Frequency Bands']
      },
      ai: {
        badge: 'STEP 04',
        title: 'AI DEEP LEARNING MODEL',
        desc: 'EEGNet and Gated Transformer neural architectures predict focus scores and cognitive fatigue instantly.',
        tags: ['EEGNet', 'Transformer', 'Real-time Inference']
      },
      cognitive: {
        badge: 'STEP 05',
        title: 'COGNITIVE STATE CLASSIFICATION',
        desc: 'Classifies 3 core mental states with >90% accuracy: Focused, Distracted, and Fatigued.',
        tags: ['FOCUSED', 'DISTRACTED', 'FATIGUED']
      },
      recommendation: {
        badge: 'STEP 06',
        title: 'RECOMMENDATION ENGINE',
        desc: 'AI recommendation system triggers smart interventions: suggests a 5-minute break or adapts lesson difficulty.',
        tags: ['Smart Intervention', 'Adaptive Break', 'Content Shift']
      },
      personalized: {
        badge: 'STEP 07',
        title: 'PERSONALIZED LEARNING',
        desc: 'Optimizes student study roadmaps and Golden Hours schedules for peak long-term retention.',
        tags: ['Adaptive Learning', 'Golden Hours', 'Optimal Score']
      }
    };

    const nodes = document.querySelectorAll('.pipeline-node');
    const badgeEl = document.getElementById('nodeBadge');
    const titleEl = document.getElementById('nodeTitle');
    const descEl = document.getElementById('nodeDesc');
    const tagsEl = document.getElementById('nodeTags');

    nodes.forEach(node => {
      node.addEventListener('click', () => {
        const key = node.dataset.node;
        const data = pipelineData[key];
        if (!data) return;

        nodes.forEach(n => n.classList.remove('active'));
        node.classList.add('active');

        if (badgeEl) badgeEl.textContent = data.badge;
        if (titleEl) titleEl.textContent = data.title;
        if (descEl) descEl.textContent = data.desc;
        if (tagsEl) {
          tagsEl.innerHTML = data.tags.map(t => `<span class="d-tag">${t}</span>`).join('');
        }
      });
    });

    // Innovation Signal Loop Sequential Animation
    const loopKeys = ['loop-eeg', 'loop-ai', 'loop-context', 'loop-decision', 'loop-learning'];
    let loopIndex = 0;
    setInterval(() => {
      loopKeys.forEach(k => {
        document.getElementById(k)?.classList.remove('active-loop');
      });
      const activeEl = document.getElementById(loopKeys[loopIndex]);
      if (activeEl) activeEl.classList.add('active-loop');
      loopIndex = (loopIndex + 1) % loopKeys.length;
    }, 1200);

    // Business Model Canvas Modal (Full English)
    const bmcData = {
      partners: {
        icon: '🤝',
        title: 'Key Partners',
        desc: '• Hardware sensor manufacturers & medical-grade dry EEG electrode suppliers.<br>• K-12 Schools, Universities & EdTech platforms.<br>• Online LMS (Learning Management Systems).<br>• Neuroscience research institutes & BCI labs.'
      },
      activities: {
        icon: '⚡',
        title: 'Key Activities',
        desc: '• Algorithm R&D for real-time EEG feature extraction & AI classification.<br>• Ergonomic dry-electrode headgear design.<br>• Adaptive learning platform software engineering.<br>• Bio-signal data privacy and security compliance.'
      },
      resources: {
        icon: '🧠',
        title: 'Key Resources',
        desc: '• Proprietary EEG brainwave dataset for AI training.<br>• Core team of AI engineers, neurotech researchers, and EdTech designers.<br>• Ultra-low latency signal processing algorithms.'
      },
      value: {
        icon: '💡',
        title: 'Value Proposition',
        desc: '• <strong>Accurate real-time focus measurement</strong> via EEG.<br>• <strong>Early fatigue detection</strong> before burnout occurs.<br>• <strong>Personalized adaptive learning pathways</strong> dynamically adjusted in real time.'
      },
      relationships: {
        icon: '❤️',
        title: 'Customer Relationships',
        desc: '• 24/7 AI Neuro-Coach Assistant.<br>• Parent dashboard & weekly cognitive progress reports.<br>• Community learning support & neuro-education resources.'
      },
      channels: {
        icon: '📢',
        title: 'Channels',
        desc: '• Direct B2C website sales.<br>• B2B enterprise partnerships with schools & academies.<br>• EdTech partner API integrations.'
      },
      segments: {
        icon: '🎯',
        title: 'Customer Segments',
        desc: '• Students (15–22+ years old) seeking peak study efficiency.<br>• Parents looking for scientific, transparent learning tools.<br>• K-12 schools, universities, and online learning platforms.'
      },
      costs: {
        icon: '📉',
        title: 'Cost Structure',
        desc: '• EEG Headset manufacturing & assembly COGS.<br>• Edge AI Cloud server infrastructure.<br>• R&D software engineering, marketing, and system maintenance.'
      },
      revenue: {
        icon: '💰',
        title: 'Revenue Streams',
        desc: '• <strong>Hardware Sales:</strong> ~13,000,000 VNĐ / EEG device.<br>• <strong>SaaS Subscription:</strong> 300,000 VNĐ / month.<br>• <strong>B2B Enterprise:</strong> School packages, LMS licensing, and support.'
      }
    };

    const bmcCards = document.querySelectorAll('.bmc-card');
    const bmcModalOverlay = document.getElementById('bmcModalOverlay');
    const bmcModalIcon = document.getElementById('bmcModalIcon');
    const bmcModalTitle = document.getElementById('bmcModalTitle');
    const bmcModalBody = document.getElementById('bmcModalBody');
    const closeBmcModal = document.getElementById('closeBmcModal');
    const closeBmcBtn = document.getElementById('closeBmcBtn');

    bmcCards.forEach(card => {
      card.addEventListener('click', () => {
        const key = card.dataset.bmc;
        const info = bmcData[key];
        if (!info) return;

        if (bmcModalIcon) bmcModalIcon.textContent = info.icon;
        if (bmcModalTitle) bmcModalTitle.textContent = info.title;
        if (bmcModalBody) bmcModalBody.innerHTML = info.desc;
        bmcModalOverlay?.classList.remove('hidden');
      });
    });

    const hideBmcModal = () => bmcModalOverlay?.classList.add('hidden');
    closeBmcModal?.addEventListener('click', hideBmcModal);
    closeBmcBtn?.addEventListener('click', hideBmcModal);
  }

  // Particle Neural Canvas Renderer
  function initNeuralCanvas(canvasId) {
    const canvas = document.getElementById(canvasId);
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = canvas.offsetWidth || window.innerWidth;
    let height = canvas.height = canvas.offsetHeight || 500;

    window.addEventListener('resize', () => {
      width = canvas.width = canvas.offsetWidth || window.innerWidth;
      height = canvas.height = canvas.offsetHeight || 500;
    });

    const particles = [];
    const numParticles = 55;

    for (let i = 0; i < numParticles; i++) {
      particles.push({
        x: Math.random() * width,
        y: Math.random() * height,
        vx: (Math.random() - 0.5) * 0.9,
        vy: (Math.random() - 0.5) * 0.9,
        radius: Math.random() * 2.2 + 1
      });
    }

    function animate() {
      ctx.clearRect(0, 0, width, height);

      // Draw connections
      for (let i = 0; i < particles.length; i++) {
        for (let j = i + 1; j < particles.length; j++) {
          const dx = particles[i].x - particles[j].x;
          const dy = particles[i].y - particles[j].y;
          const dist = Math.sqrt(dx * dx + dy * dy);

          if (dist < 140) {
            ctx.beginPath();
            ctx.moveTo(particles[i].x, particles[i].y);
            ctx.lineTo(particles[j].x, particles[j].y);
            ctx.strokeStyle = `rgba(0, 240, 255, ${1 - dist / 140 * 0.8})`;
            ctx.lineWidth = 0.8;
            ctx.stroke();
          }
        }
      }

      // Draw particles
      particles.forEach(p => {
        p.x += p.vx;
        p.y += p.vy;

        if (p.x < 0 || p.x > width) p.vx *= -1;
        if (p.y < 0 || p.y > height) p.vy *= -1;

        ctx.beginPath();
        ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
        ctx.fillStyle = '#00F0FF';
        ctx.shadowBlur = 12;
        ctx.shadowColor = '#00F0FF';
        ctx.fill();
        ctx.shadowBlur = 0;
      });

      requestAnimationFrame(animate);
    }

    animate();
  }

  // --------------------------------------------------------------------------
  // 4. LIVE DEMO MODULE (initDemo)
  // --------------------------------------------------------------------------
  function initDemo() {
    // Sub-tabs switching in Live Demo
    const subnavBtns = document.querySelectorAll('.subnav-btn');
    const subtabViews = document.querySelectorAll('.demo-subtab-view');

    subnavBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const targetSub = btn.dataset.subtab;

        subnavBtns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        subtabViews.forEach(view => {
          view.classList.toggle('active-subtab', view.id === `subtab-${targetSub}`);
        });

        if (targetSub === 'analytics') {
          drawAnalyticsTimelineChart();
        }
      });
    });

    // Connect EEG Button Handler
    const connectEegBtn = document.getElementById('connectEegBtn');
    const connectBtnText = document.getElementById('connectBtnText');
    const eegConnStatus = document.getElementById('eegConnStatus');
    const eegDot = document.getElementById('eegDot');
    const eegStatusText = document.getElementById('eegStatusText');

    connectEegBtn?.addEventListener('click', () => {
      if (AppState.eegConnected) {
        // Disconnect
        AppState.eegConnected = false;
        if (connectBtnText) connectBtnText.textContent = 'CONNECT EEG';
        if (eegDot) { eegDot.className = 'status-dot red-dot'; }
        if (eegStatusText) eegStatusText.textContent = 'EEG DISCONNECTED';
        showToast('EEG Headset Disconnected.');
      } else {
        // Connect
        if (connectBtnText) connectBtnText.textContent = 'CONNECTING...';
        setTimeout(() => {
          AppState.eegConnected = true;
          if (connectBtnText) connectBtnText.textContent = 'DISCONNECT EEG';
          if (eegDot) { eegDot.className = 'status-dot green-dot'; }
          if (eegStatusText) eegStatusText.textContent = 'CONNECTED (8 CHANNELS | GOOD)';
          showToast('EEG Headset Connected! 8 Channels Active.');
        }, 1200);
      }
    });

    // Apply Recommendation Button Handler
    const applyRecommendationBtn = document.getElementById('applyRecommendationBtn');
    applyRecommendationBtn?.addEventListener('click', () => {
      showToast('Adaptive Action Applied! Focus score boosted.');
      
      // Simulate Focus score recovery
      AppState.focusScore = Math.min(100, AppState.focusScore + 12);
      AppState.cognitiveState = 'FOCUSED';
      updateFocusScoreUI();
    });
  }

  // --------------------------------------------------------------------------
  // 5. EEG SIMULATION ENGINE (initEEGSimulation)
  // --------------------------------------------------------------------------
  function initEEGSimulation() {
    const canvas = document.getElementById('eegWaveformCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    let width = canvas.width = canvas.offsetWidth || 500;
    let height = canvas.height = canvas.offsetHeight || 270;

    window.addEventListener('resize', () => {
      width = canvas.width = canvas.offsetWidth || 500;
      height = canvas.height = canvas.offsetHeight || 270;
    });

    let phase = 0;

    function renderWaveforms() {
      ctx.clearRect(0, 0, width, height);

      const numChannels = 8;
      const channelHeight = height / numChannels;
      const colors = ['#00F0FF', '#3B82F6', '#39FF88', '#FFB800', '#B066FF', '#00F0FF', '#39FF88', '#FF4D67'];

      phase += 0.05;

      for (let ch = 0; ch < numChannels; ch++) {
        const centerY = channelHeight * ch + channelHeight / 2;

        ctx.beginPath();
        ctx.strokeStyle = AppState.eegConnected ? colors[ch] : 'rgba(148, 163, 184, 0.3)';
        ctx.lineWidth = 1.8;

        for (let x = 0; x < width; x += 3) {
          let amplitude = AppState.eegConnected ? 12 : 2;
          
          if (AppState.focusScore < 50) amplitude *= 1.4;

          const freq1 = 0.02 + ch * 0.005;
          const freq2 = 0.05;
          const noise = AppState.eegConnected ? (Math.random() - 0.5) * 3 : 0;

          const y = centerY + Math.sin(x * freq1 + phase + ch) * amplitude + Math.cos(x * freq2 - phase) * (amplitude * 0.4) + noise;

          if (x === 0) ctx.moveTo(x, y);
          else ctx.lineTo(x, y);
        }

        ctx.stroke();
      }

      requestAnimationFrame(renderWaveforms);
    }

    renderWaveforms();

    setInterval(() => {
      if (!AppState.eegConnected && !AppState.demo60sRunning) return;

      const delta = (Math.random() - 0.48) * 4;
      AppState.focusScore = Math.max(35, Math.min(98, Math.round(AppState.focusScore + delta)));

      if (AppState.focusScore >= 75) {
        AppState.cognitiveState = 'FOCUSED';
        AppState.brainBands.beta = Math.min(95, AppState.brainBands.beta + 1);
        AppState.brainBands.theta = Math.max(20, AppState.brainBands.theta - 1);
      } else if (AppState.focusScore >= 50) {
        AppState.cognitiveState = 'DISTRACTED';
      } else {
        AppState.cognitiveState = 'FATIGUED';
        AppState.brainBands.theta = Math.min(85, AppState.brainBands.theta + 2);
      }

      AppState.confidenceScore = Math.max(82, Math.min(99, Math.round(88 + (Math.random() - 0.5) * 6)));

      updateFocusScoreUI();
      updateBrainBandsUI();
      updateAIInsightUI();

      if (AppState.sessionActive && !AppState.sessionPaused) {
        AppState.focusHistory.push(AppState.focusScore);
      }
    }, 1000);
  }

  // --------------------------------------------------------------------------
  // 6. FOCUS SCORE GAUGE & STATE UI (initFocusScore)
  // --------------------------------------------------------------------------
  function initFocusScore() {
    updateFocusScoreUI();
  }

  function updateFocusScoreUI() {
    const scoreValEl = document.getElementById('focusScoreValue');
    const stateLabelEl = document.getElementById('focusStateLabel');
    const gaugeFill = document.getElementById('gaugeCircleFill');
    const confidenceVal = document.getElementById('confidenceVal');

    const stateFocused = document.getElementById('stateChipFocused');
    const stateDistracted = document.getElementById('stateChipDistracted');
    const stateFatigued = document.getElementById('stateChipFatigued');

    if (scoreValEl) scoreValEl.textContent = AppState.focusScore;
    if (confidenceVal) confidenceVal.textContent = `${AppState.confidenceScore}%`;

    const maxOffset = 534;
    const progress = AppState.focusScore / 100;
    const dashoffset = maxOffset * (1 - progress);

    if (gaugeFill) {
      gaugeFill.style.strokeDashoffset = dashoffset;
      if (AppState.focusScore >= 75) {
        gaugeFill.style.stroke = 'var(--green-focus)';
      } else if (AppState.focusScore >= 50) {
        gaugeFill.style.stroke = 'var(--yellow-amber)';
      } else {
        gaugeFill.style.stroke = 'var(--red-warning)';
      }
    }

    if (stateLabelEl) {
      if (AppState.cognitiveState === 'FOCUSED') {
        stateLabelEl.textContent = 'HIGH FOCUS';
        stateLabelEl.className = 'score-label-badge badge-high';
      } else if (AppState.cognitiveState === 'DISTRACTED') {
        stateLabelEl.textContent = 'DISTRACTED';
        stateLabelEl.className = 'score-label-badge badge-medium';
      } else {
        stateLabelEl.textContent = 'COGNITIVE FATIGUE';
        stateLabelEl.className = 'score-label-badge badge-low';
      }
    }

    stateFocused?.classList.toggle('active', AppState.cognitiveState === 'FOCUSED');
    stateDistracted?.classList.toggle('active', AppState.cognitiveState === 'DISTRACTED');
    stateFatigued?.classList.toggle('active', AppState.cognitiveState === 'FATIGUED');
  }

  function updateBrainBandsUI() {
    const valAlpha = document.getElementById('valAlpha');
    const valBeta = document.getElementById('valBeta');
    const valTheta = document.getElementById('valTheta');
    const valGamma = document.getElementById('valGamma');

    const barAlpha = document.getElementById('barAlpha');
    const barBeta = document.getElementById('barBeta');
    const barTheta = document.getElementById('barTheta');
    const barGamma = document.getElementById('barGamma');

    if (valAlpha) valAlpha.textContent = `${AppState.brainBands.alpha}%`;
    if (valBeta) valBeta.textContent = `${AppState.brainBands.beta}%`;
    if (valTheta) valTheta.textContent = `${AppState.brainBands.theta}%`;
    if (valGamma) valGamma.textContent = `${AppState.brainBands.gamma}%`;

    if (barAlpha) barAlpha.style.width = `${AppState.brainBands.alpha}%`;
    if (barBeta) barBeta.style.width = `${AppState.brainBands.beta}%`;
    if (barTheta) barTheta.style.width = `${AppState.brainBands.theta}%`;
    if (barGamma) barGamma.style.width = `${AppState.brainBands.gamma}%`;
  }

  // --------------------------------------------------------------------------
  // 7. SESSION TIMER & SUMMARY MODAL (initSessionTimer)
  // --------------------------------------------------------------------------
  function initSessionTimer() {
    const startBtn = document.getElementById('startSessionBtn');
    const pauseBtn = document.getElementById('pauseSessionBtn');
    const endBtn = document.getElementById('endSessionBtn');
    const timerDisplay = document.getElementById('sessionTimerDisplay');
    const stateBadge = document.getElementById('sessionStateBadge');

    const summaryModal = document.getElementById('summaryModalOverlay');
    const closeSummaryModal = document.getElementById('closeSummaryModal');
    const closeSummaryBtn = document.getElementById('closeSummaryBtn');

    startBtn?.addEventListener('click', () => {
      if (!AppState.eegConnected) {
        document.getElementById('connectEegBtn')?.click();
      }

      AppState.sessionActive = true;
      AppState.sessionPaused = false;
      startBtn.disabled = true;
      if (pauseBtn) pauseBtn.disabled = false;
      if (endBtn) endBtn.disabled = false;

      if (stateBadge) {
        stateBadge.textContent = 'SESSION IN PROGRESS';
        stateBadge.style.color = 'var(--green-focus)';
      }

      clearInterval(AppState.sessionTimerInterval);
      AppState.sessionTimerInterval = setInterval(() => {
        if (!AppState.sessionPaused) {
          AppState.sessionTimeSeconds++;
          if (timerDisplay) {
            timerDisplay.textContent = formatTimer(AppState.sessionTimeSeconds);
          }
        }
      }, 1000);

      showToast('Learning Session Started!');
    });

    pauseBtn?.addEventListener('click', () => {
      AppState.sessionPaused = !AppState.sessionPaused;
      if (AppState.sessionPaused) {
        pauseBtn.textContent = '▶ RESUME';
        if (stateBadge) stateBadge.textContent = 'SESSION PAUSED';
      } else {
        pauseBtn.textContent = '⏸ PAUSE';
        if (stateBadge) stateBadge.textContent = 'SESSION IN PROGRESS';
      }
    });

    endBtn?.addEventListener('click', () => {
      clearInterval(AppState.sessionTimerInterval);
      AppState.sessionActive = false;

      startBtn.disabled = false;
      if (pauseBtn) { pauseBtn.disabled = true; pauseBtn.textContent = '⏸ PAUSE'; }
      if (endBtn) endBtn.disabled = true;
      if (stateBadge) {
        stateBadge.textContent = 'SESSION ENDED';
        stateBadge.style.color = 'var(--text-muted)';
      }

      openSessionSummaryModal();
    });

    const hideSummaryModal = () => summaryModal?.classList.add('hidden');
    closeSummaryModal?.addEventListener('click', hideSummaryModal);
    closeSummaryBtn?.addEventListener('click', hideSummaryModal);
  }

  function formatTimer(totalSec) {
    const hrs = String(Math.floor(totalSec / 3600)).padStart(2, '0');
    const mins = String(Math.floor((totalSec % 3600) / 60)).padStart(2, '0');
    const secs = String(totalSec % 60).padStart(2, '0');
    return `${hrs}:${mins}:${secs}`;
  }

  function openSessionSummaryModal() {
    const modal = document.getElementById('summaryModalOverlay');
    const sumAvgFocus = document.getElementById('sumAvgFocus');
    const sumPeakFocus = document.getElementById('sumPeakFocus');
    const sumFatigue = document.getElementById('sumFatigue');
    const sumDuration = document.getElementById('sumDuration');

    const history = AppState.focusHistory.length > 0 ? AppState.focusHistory : [85, 88, 92, 86, 78, 83, 89];
    const avg = Math.round(history.reduce((a, b) => a + b, 0) / history.length);
    const peak = Math.max(...history);

    if (sumAvgFocus) sumAvgFocus.textContent = `${avg}%`;
    if (sumPeakFocus) sumPeakFocus.textContent = `${peak}%`;
    if (sumFatigue) sumFatigue.textContent = avg < 60 ? 'High' : 'Low';
    if (sumDuration) sumDuration.textContent = `${Math.max(1, Math.round(AppState.sessionTimeSeconds / 60))} min`;

    modal?.classList.remove('hidden');

    setTimeout(drawSummaryChart, 100);
  }

  // --------------------------------------------------------------------------
  // 8. CHARTS MODULE (initCharts)
  // --------------------------------------------------------------------------
  function initCharts() {
    drawPositioningChart();
  }

  function drawPositioningChart() {
    const canvas = document.getElementById('positioningCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const w = canvas.width = 700;
    const h = canvas.height = 350;

    ctx.clearRect(0, 0, w, h);

    ctx.strokeStyle = 'rgba(255, 255, 255, 0.2)';
    ctx.lineWidth = 2;

    // Y Axis (Quality)
    ctx.beginPath();
    ctx.moveTo(w / 2, 30);
    ctx.lineTo(w / 2, h - 40);
    ctx.stroke();

    // X Axis (Price)
    ctx.beginPath();
    ctx.moveTo(50, h / 2);
    ctx.lineTo(w - 50, h / 2);
    ctx.stroke();

    // Axis Labels
    ctx.fillStyle = '#00F0FF';
    ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
    ctx.fillText('QUALITY & ADAPTIVE REAL-TIME FEEDBACK ↑', w / 2 - 145, 20);
    ctx.fillText('PRICE (ACCESSIBILITY) →', w - 165, h / 2 + 20);

    // Competitor Items
    const items = [
      { name: 'EEGee ⚡', x: w / 2 - 140, y: 70, color: '#39FF88', radius: 24, highlight: true },
      { name: 'Muse EEG AI', x: w / 2 + 120, y: h / 2 + 60, color: '#FFB800', radius: 18 },
      { name: 'EMOTIV', x: w / 2 + 180, y: 90, color: '#7000FF', radius: 20 }
    ];

    items.forEach(item => {
      ctx.beginPath();
      ctx.arc(item.x, item.y, item.radius, 0, Math.PI * 2);
      ctx.fillStyle = item.color;
      ctx.shadowBlur = item.highlight ? 25 : 10;
      ctx.shadowColor = item.color;
      ctx.fill();
      ctx.shadowBlur = 0;

      ctx.fillStyle = item.highlight ? '#000' : '#FFFFFF';
      ctx.font = 'bold 12px "Plus Jakarta Sans", sans-serif';
      ctx.textAlign = 'center';
      ctx.fillText(item.name, item.x, item.y + 4);
    });
  }

  function drawAnalyticsTimelineChart() {
    const canvas = document.getElementById('analyticsTimelineCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const w = canvas.width = canvas.offsetWidth || 900;
    const h = canvas.height = 290;

    ctx.clearRect(0, 0, w, h);

    const points = [82, 85, 91, 94, 88, 75, 68, 72, 85, 90, 87];
    const stepX = w / (points.length - 1);

    ctx.strokeStyle = 'rgba(255,255,255,0.05)';
    ctx.lineWidth = 1;
    for (let y = 40; y < h; y += 40) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }

    ctx.beginPath();
    ctx.strokeStyle = '#00F0FF';
    ctx.lineWidth = 3;

    points.forEach((val, i) => {
      const x = i * stepX;
      const y = h - (val / 100) * (h - 60) - 30;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();

    ctx.lineTo(w, h);
    ctx.lineTo(0, h);
    const grad = ctx.createLinearGradient(0, 0, 0, h);
    grad.addColorStop(0, 'rgba(0, 240, 255, 0.35)');
    grad.addColorStop(1, 'rgba(0, 240, 255, 0)');
    ctx.fillStyle = grad;
    ctx.fill();
  }

  function drawSummaryChart() {
    const canvas = document.getElementById('summaryChartCanvas');
    if (!canvas) return;
    const ctx = canvas.getContext('2d');

    const w = canvas.width = 500;
    const h = canvas.height = 180;

    ctx.clearRect(0, 0, w, h);

    const data = AppState.focusHistory.length > 3 ? AppState.focusHistory.slice(-15) : [80, 82, 87, 85, 90, 92, 86, 75, 78, 84, 88];
    const stepX = w / (data.length - 1);

    ctx.beginPath();
    ctx.strokeStyle = '#39FF88';
    ctx.lineWidth = 2.5;

    data.forEach((val, i) => {
      const x = i * stepX;
      const y = h - (val / 100) * (h - 40) - 20;
      if (i === 0) ctx.moveTo(x, y);
      else ctx.lineTo(x, y);
    });

    ctx.stroke();
  }

  // --------------------------------------------------------------------------
  // 9. AI INSIGHTS ENGINE (initAIInsights)
  // --------------------------------------------------------------------------
  function initAIInsights() {
    updateAIInsightUI();
    initAICoachChat();
  }

  function updateAIInsightUI() {
    const mainText = document.getElementById('aiInsightMainText');
    const subText = document.getElementById('aiInsightSubText');

    if (!mainText || !subText) return;

    if (AppState.focusScore >= 75) {
      mainText.textContent = 'Student maintains a stable high-focus state. Beta wave ratio is optimal for complex problem-solving.';
      subText.textContent = 'Recommendation: Continue the current learning session for another 15 minutes before taking a scheduled break.';
    } else if (AppState.focusScore >= 50) {
      mainText.textContent = 'Focus score has decreased over the last 3 minutes. Mild distraction detected in Parietal channels.';
      subText.textContent = 'Recommended Action: Shift to visual learning mode or reduce problem difficulty.';
    } else {
      mainText.textContent = 'COGNITIVE FATIGUE WARNING: Theta wave power has spiked (35% -> 82%). High risk of mental burnout.';
      subText.textContent = 'Suggested Intervention: 5-minute break immediately before resuming.';
    }
  }

  function initAICoachChat() {
    const chatInput = document.getElementById('chatInputField');
    const sendBtn = document.getElementById('chatSendBtn');
    const messagesArea = document.getElementById('chatMessagesArea');
    const quickChips = document.querySelectorAll('.quick-chip');

    const responses = {
      'Why was my focus lower today?': 'Your focus score decreased during the final 15 minutes of the session due to cognitive fatigue. Simulated EEG shows increased Theta wave power (35% -> 58%).',
      'Analyze my session': 'Session Overview: Average focus score was 84%. Peak focus reached 94% during the first 20 minutes. Total effective learning time: 22 minutes.',
      'Build my schedule': 'Based on your neuro-profile, your Golden Hours are 18:30 - 20:30. I recommend scheduling Mathematics on Monday 18:30 and Physics on Thursday 18:30.',
      'Explain my focus': 'Your Focus Score is calculated by real-time Beta wave power ratio divided by (Alpha + Theta) power. Higher ratio = higher cognitive engagement.',
      'Give me a break': 'Suggested break: Take 5 minutes away from screens. Close your eyes and take slow deep breaths to restore Alpha wave balance.'
    };

    function appendUserMessage(text) {
      const msgDiv = document.createElement('div');
      msgDiv.className = 'chat-msg msg-user';
      msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
      messagesArea?.appendChild(msgDiv);
      messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    function appendAIMessage(text) {
      const msgDiv = document.createElement('div');
      msgDiv.className = 'chat-msg msg-ai';
      msgDiv.innerHTML = `<div class="msg-bubble">${text}</div>`;
      messagesArea?.appendChild(msgDiv);
      messagesArea.scrollTop = messagesArea.scrollHeight;
    }

    function handleSend(userText) {
      if (!userText.trim()) return;
      appendUserMessage(userText);
      if (chatInput) chatInput.value = '';

      setTimeout(() => {
        const reply = responses[userText] || `Based on your simulated EEG brainwave stream, your current focus score is ${AppState.focusScore}%. AI Coach recommends keeping a steady study pace and taking timely breaks when fatigue rises.`;
        appendAIMessage(reply);
      }, 600);
    }

    sendBtn?.addEventListener('click', () => handleSend(chatInput?.value || ''));
    chatInput?.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') handleSend(chatInput.value);
    });

    quickChips.forEach(chip => {
      chip.addEventListener('click', () => {
        const q = chip.dataset.question || chip.textContent;
        handleSend(q);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 10. BGK MODE PRESENTATION ENGINE (initBGKMode)
  // --------------------------------------------------------------------------
  function initBGKMode() {
    const bgkToggleBtn = document.getElementById('bgkModeToggleBtn');
    const bgkFloatingBar = document.getElementById('bgkFloatingBar');
    const bgkExitBtn = document.getElementById('bgkExitBtn');
    const bgkPrevBtn = document.getElementById('bgkPrevBtn');
    const bgkNextBtn = document.getElementById('bgkNextBtn');
    const bgkStepBtns = document.querySelectorAll('.bgk-step-btn');

    const steps = [
      { sectionId: 'problem', tab: 'pitchdeck', name: '01 Problem' },
      { sectionId: 'solution', tab: 'pitchdeck', name: '02 Solution' },
      { sectionId: 'how-it-works', tab: 'pitchdeck', name: '03 Tech' },
      { sectionId: 'market', tab: 'pitchdeck', name: '04 Market' },
      { sectionId: 'business', tab: 'pitchdeck', name: '05 Business' },
      { sectionId: 'liveDemoTab', tab: 'livedemo', name: '06 Live Demo' }
    ];

    function toggleBGKMode() {
      AppState.bgkModeActive = !AppState.bgkModeActive;
      bgkToggleBtn?.classList.toggle('active', AppState.bgkModeActive);
      bgkFloatingBar?.classList.toggle('hidden', !AppState.bgkModeActive);

      if (AppState.bgkModeActive) {
        goToBGKStep(0);
        showToast('BGK Presentation Mode Activated!');
      }
    }

    function goToBGKStep(stepIndex) {
      if (stepIndex < 0 || stepIndex >= steps.length) return;
      AppState.bgkStep = stepIndex;
      const step = steps[stepIndex];

      bgkStepBtns.forEach((b, i) => b.classList.toggle('active', i === stepIndex));

      if (step.tab === 'livedemo') {
        document.getElementById('demoTabBtn')?.click();
      } else {
        document.getElementById('pitchTabBtn')?.click();
        const secEl = document.getElementById(step.sectionId);
        if (secEl) {
          secEl.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
      }
    }

    bgkToggleBtn?.addEventListener('click', toggleBGKMode);
    bgkExitBtn?.addEventListener('click', toggleBGKMode);
    bgkPrevBtn?.addEventListener('click', () => goToBGKStep(AppState.bgkStep - 1));
    bgkNextBtn?.addEventListener('click', () => goToBGKStep(AppState.bgkStep + 1));

    bgkStepBtns.forEach(btn => {
      btn.addEventListener('click', () => {
        const stepIdx = parseInt(btn.dataset.bgkStep, 10);
        goToBGKStep(stepIdx);
      });
    });
  }

  // --------------------------------------------------------------------------
  // 11. QUICK 60-SECOND DEMO ENGINE (initQuickDemo)
  // --------------------------------------------------------------------------
  function initQuickDemo() {
    const start60sBtn = document.getElementById('start60sDemoBtn');
    const stop60sBtn = document.getElementById('stop60sDemoBtn');
    const banner = document.getElementById('demoProgressBanner');
    const progressBar = document.getElementById('demoProgressBar');
    const stepText = document.getElementById('demoStepText');
    const timerText = document.getElementById('demoCountdown');

    const demoScript = [
      { time: 0, text: 'Connecting EEG Headset...', action: () => { document.getElementById('connectEegBtn')?.click(); } },
      { time: 10, text: 'EEG Signal Detected! 8 Channels Streaming...', action: () => { AppState.focusScore = 88; } },
      { time: 20, text: 'AI Analyzing Brainwave Frequencies (Alpha/Beta)...', action: () => { AppState.brainBands.beta = 88; } },
      { time: 30, text: 'Focus Score = 86 (HIGH FOCUS Detected)', action: () => { AppState.cognitiveState = 'FOCUSED'; } },
      { time: 40, text: 'Simulating Shift in Attention...', action: () => { AppState.focusScore = 65; AppState.cognitiveState = 'DISTRACTED'; } },
      { time: 50, text: 'AI Detects Cognitive Fatigue Warning!', action: () => { AppState.focusScore = 44; AppState.cognitiveState = 'FATIGUED'; } },
      { time: 60, text: 'Adaptive Recommendation Generated & Summary Ready!', action: () => { document.getElementById('startSessionBtn')?.click(); document.getElementById('endSessionBtn')?.click(); } }
    ];

    function start60sDemo() {
      if (AppState.demo60sRunning) return;
      AppState.demo60sRunning = true;
      AppState.demo60sTimer = 0;

      document.getElementById('demoTabBtn')?.click();
      banner?.classList.remove('hidden');

      showToast('Starting 60-Second Automated Judge Demo!');

      clearInterval(AppState.demo60sInterval);
      AppState.demo60sInterval = setInterval(() => {
        AppState.demo60sTimer++;

        const currentSec = AppState.demo60sTimer;
        const progress = (currentSec / 60) * 100;
        if (progressBar) progressBar.style.width = `${progress}%`;
        if (timerText) timerText.textContent = `${60 - currentSec}s`;

        const scriptItem = demoScript.find(s => s.time === currentSec);
        if (scriptItem) {
          if (stepText) stepText.textContent = scriptItem.text;
          scriptItem.action();
        }

        if (currentSec >= 60) {
          stop60sDemo();
        }
      }, 1000);
    }

    function stop60sDemo() {
      AppState.demo60sRunning = false;
      clearInterval(AppState.demo60sInterval);
      banner?.classList.add('hidden');
    }

    start60sBtn?.addEventListener('click', start60sDemo);
    stop60sBtn?.addEventListener('click', stop60sDemo);
  }

  // --------------------------------------------------------------------------
  // HELPER: TOAST NOTIFICATIONS
  // --------------------------------------------------------------------------
  function showToast(message) {
    const container = document.getElementById('toastContainer');
    if (!container) return;

    const toast = document.createElement('div');
    toast.className = 'toast-msg';
    toast.textContent = message;

    container.appendChild(toast);

    setTimeout(() => {
      toast.style.opacity = '0';
      toast.style.transform = 'translateX(100%)';
      setTimeout(() => toast.remove(), 300);
    }, 3000);
  }
});
