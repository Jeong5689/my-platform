// ============================================================
// ✅ DISCOVR - 메인 JavaScript 인터랙션
// ============================================================

// ── 1. DOM이 완전히 로드된 후 실행 ──────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initNavScroll();        // 네비게이션 스크롤 효과
  initHeroAnimation();    // 히어로 카드 애니메이션
  initScrollReveal();     // 스크롤 등장 애니메이션
  initLikeButtons();      // 좋아요 버튼 기능
  initLiveBadge();        // 실시간 뱃지 숫자 업데이트
  initTopicHover();       // 토픽 카드 호버 효과
  initSearchBar();        // 검색창 기능
  initCounter();          // 숫자 카운터 애니메이션
  initCardRipple();       // 카드 클릭 리플 효과
  initScrollToTop();      // 맨 위로 버튼
  initMobileMenu();       // 모바일 메뉴
  initDarkMode();         // 다크모드 토글
});


// ── 2. 네비게이션 스크롤 효과 ───────────────────────────────
function initNavScroll() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  window.addEventListener('scroll', () => {
    if (window.scrollY > 80) {
      // 스크롤 내려가면 배경 진하게 + 그림자 추가
      nav.style.background = 'rgba(255,255,255,0.98)';
      nav.style.boxShadow = '0 4px 20px rgba(0,0,0,0.1)';
    } else {
      // 최상단이면 원래대로
      nav.style.background = 'rgba(255,255,255,0.95)';
      nav.style.boxShadow = 'none';
    }
  });
}


// ── 3. 히어로 카드 플로팅 애니메이션 ────────────────────────
function initHeroAnimation() {
  const cards = document.querySelectorAll('.hcard');
  
  cards.forEach((card, index) => {
    // 각 카드마다 다른 속도로 위아래 떠다니는 효과
    const duration = 3000 + index * 500; // 3초 ~ 5.5초
    const delay = index * 300;           // 순차적 시작

    card.style.animation = `floatCard ${duration}ms ease-in-out ${delay}ms infinite`;
  });

  // 동적으로 keyframes 추가
  const style = document.createElement('style');
  style.textContent = `
    @keyframes floatCard {
      0%, 100% { transform: translateY(0px) rotate(0deg); }
      33%       { transform: translateY(-12px) rotate(1deg); }
      66%       { transform: translateY(-6px) rotate(-1deg); }
    }
  `;
  document.head.appendChild(style);
}


// ── 4. 스크롤 등장 애니메이션 (Intersection Observer) ────────
function initScrollReveal() {
  // 등장 애니메이션 CSS 주입
  const style = document.createElement('style');
  style.textContent = `
    .reveal {
      opacity: 0;
      transform: translateY(30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal.visible {
      opacity: 1;
      transform: translateY(0);
    }
    .reveal-left {
      opacity: 0;
      transform: translateX(-30px);
      transition: opacity 0.6s ease, transform 0.6s ease;
    }
    .reveal-left.visible {
      opacity: 1;
      transform: translateX(0);
    }
    /* 카드들 순차적 등장 딜레이 */
    .reveal:nth-child(1) { transition-delay: 0.0s; }
    .reveal:nth-child(2) { transition-delay: 0.1s; }
    .reveal:nth-child(3) { transition-delay: 0.2s; }
    .reveal:nth-child(4) { transition-delay: 0.3s; }
    .reveal:nth-child(5) { transition-delay: 0.4s; }
    .reveal:nth-child(6) { transition-delay: 0.5s; }
  `;
  document.head.appendChild(style);

  // 모든 카드, 섹션에 reveal 클래스 자동 추가
  const targets = document.querySelectorAll(
    '.card, .topic-card, .tip-card, .fun-card, .rank-list, .comm-post, .sec'
  );
  targets.forEach(el => el.classList.add('reveal'));

  // Intersection Observer로 뷰포트 진입 감지
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible'); // 보이면 visible 추가
        observer.unobserve(entry.target);      // 한 번만 실행
      }
    });
  }, {
    threshold: 0.1,    // 10% 보이면 실행
    rootMargin: '0px 0px -50px 0px' // 50px 여유
  });

  targets.forEach(el => observer.observe(el));
}


// ── 5. 좋아요 버튼 기능 ────────────────────────────────────
function initLikeButtons() {
  // 동적으로 좋아요 버튼 추가
  document.querySelectorAll('.card').forEach(card => {
    const meta = card.querySelector('.card-meta');
    if (!meta) return;

    // 좋아요 버튼 생성
    const likeBtn = document.createElement('button');
    likeBtn.className = 'like-action-btn';
    likeBtn.innerHTML = '🤍 좋아요';
    likeBtn.style.cssText = `
      margin-top: 8px;
      padding: 5px 12px;
      border: 1.5px solid #e5e7eb;
      border-radius: 20px;
      background: white;
      font-size: 0.75em;
      cursor: pointer;
      color: #6b7280;
      transition: all 0.2s;
      display: block;
    `;

    // 클릭 이벤트
    likeBtn.addEventListener('click', (e) => {
      e.stopPropagation();
      const isLiked = likeBtn.dataset.liked === 'true';

      if (!isLiked) {
        // 좋아요 ON
        likeBtn.innerHTML = '❤️ 좋아요';
        likeBtn.style.borderColor = '#F97316';
        likeBtn.style.color = '#F97316';
        likeBtn.style.background = '#FFF7ED';
        likeBtn.dataset.liked = 'true';

        // 하트 폭죽 효과
        createHeartBurst(e.clientX, e.clientY);
        showToast('❤️ 좋아요를 눌렀어요!');
      } else {
        // 좋아요 OFF
        likeBtn.innerHTML = '🤍 좋아요';
        likeBtn.style.borderColor = '#e5e7eb';
        likeBtn.style.color = '#6b7280';
        likeBtn.style.background = 'white';
        likeBtn.dataset.liked = 'false';
      }
    });

    meta.appendChild(likeBtn);
  });
}

// 하트 폭죽 효과
function createHeartBurst(x, y) {
  const hearts = ['❤️', '🧡', '💛', '💚', '💙', '💜'];
  
  for (let i = 0; i < 8; i++) {
    const heart = document.createElement('div');
    heart.textContent = hearts[Math.floor(Math.random() * hearts.length)];
    heart.style.cssText = `
      position: fixed;
      left: ${x}px;
      top: ${y}px;
      font-size: ${12 + Math.random() * 12}px;
      pointer-events: none;
      z-index: 9999;
      transition: all 0.8s ease-out;
      opacity: 1;
    `;
    document.body.appendChild(heart);

    // 랜덤 방향으로 퍼지기
    const angle = (i / 8) * 360;
    const distance = 60 + Math.random() * 40;
    const rad = (angle * Math.PI) / 180;

    setTimeout(() => {
      heart.style.transform = `translate(
        ${Math.cos(rad) * distance}px,
        ${Math.sin(rad) * distance}px
      ) scale(0)`;
      heart.style.opacity = '0';
    }, 10);

    // DOM에서 제거
    setTimeout(() => heart.remove(), 900);
  }
}


// ── 6. 실시간 뱃지 숫자 업데이트 ────────────────────────────
function initLiveBadge() {
  // LIVE 뷰어 수 시뮬레이션
  const liveBadges = document.querySelectorAll('.live-badge');
  liveBadges.forEach(badge => {
    let count = Math.floor(Math.random() * 500) + 200;
    
    setInterval(() => {
      // 랜덤하게 증감 (실시간 느낌)
      count += Math.floor(Math.random() * 10) - 3;
      if (count < 100) count = 100;
      badge.innerHTML = `
        <span class="live-dot"></span>
        LIVE · ${count.toLocaleString()}명 시청중
      `;
    }, 3000); // 3초마다 업데이트
  });
}


// ── 7. 토픽 카드 호버 효과 ─────────────────────────────────
function initTopicHover() {
  document.querySelectorAll('.topic-card, .topic-item').forEach(card => {
    card.addEventListener('mouseenter', () => {
      card.style.transform = 'translateY(-8px) scale(1.03)';
      card.style.boxShadow = '0 16px 40px rgba(79,70,229,0.2)';
    });
    card.addEventListener('mouseleave', () => {
      card.style.transform = '';
      card.style.boxShadow = '';
    });
    // 클릭 시 토스트 메시지
    card.addEventListener('click', () => {
      const label = card.querySelector('.topic-label');
      if (label) showToast(`🔍 "${label.textContent}" 토픽을 검색합니다`);
    });
  });
}


// ── 8. 검색창 기능 ────────────────────────────────────────
function initSearchBar() {
  const nav = document.querySelector('.nav');
  if (!nav) return;

  // 검색 아이콘 버튼 추가
  const searchBtn = document.createElement('button');
  searchBtn.innerHTML = '🔍';
  searchBtn.style.cssText = `
    background: #f1f5f9;
    border: none;
    border-radius: 20px;
    padding: 6px 14px;
    font-size: 1em;
    cursor: pointer;
    transition: background 0.2s;
    margin-right: 8px;
  `;

  // 검색 오버레이 생성
  const searchOverlay = document.createElement('div');
  searchOverlay.style.cssText = `
    display: none;
    position: fixed;
    inset: 0;
    background: rgba(0,0,0,0.6);
    backdrop-filter: blur(8px);
    z-index: 9999;
    align-items: flex-start;
    justify-content: center;
    padding-top: 15vh;
  `;
  searchOverlay.innerHTML = `
    <div style="
      background: white;
      border-radius: 20px;
      padding: 2em;
      width: 90%;
      max-width: 600px;
      box-shadow: 0 25px 60px rgba(0,0,0,0.3);
    ">
      <div style="display:flex;align-items:center;gap:12px;border:2px solid #4F46E5;border-radius:50px;padding:12px 20px;">
        <span style="font-size:1.2em">🔍</span>
        <input 
          id="search-input"
          type="text" 
          placeholder="검색어를 입력하세요..." 
          style="flex:1;border:none;outline:none;font-size:1em;color:#111827;"
        >
        <button id="search-close" style="background:none;border:none;font-size:1.2em;cursor:pointer;color:#9ca3af;">✕</button>
      </div>
      <div style="margin-top:1.2em;">
        <div style="font-size:0.8em;color:#9ca3af;margin-bottom:0.6em;">인기 검색어</div>
        <div style="display:flex;flex-wrap:wrap;gap:0.5em;" id="popular-tags">
          ${['전기세절약','여름패션','직장인밈','심리테스트','건강꿀팁','재테크','AI활용','맛집추천']
            .map(t => `<span style="
              background:#EEF2FF;color:#4F46E5;
              padding:5px 12px;border-radius:20px;
              font-size:0.8em;font-weight:600;cursor:pointer;
            ">${t}</span>`).join('')}
        </div>
      </div>
    </div>
  `;
  document.body.appendChild(searchOverlay);

  // 검색 버튼 클릭 → 오버레이 열기
  searchBtn.addEventListener('click', () => {
    searchOverlay.style.display = 'flex';
    setTimeout(() => document.getElementById('search-input')?.focus(), 100);
  });

  // 닫기 버튼
  searchOverlay.addEventListener('click', (e) => {
    if (e.target === searchOverlay || e.target.id === 'search-close') {
      searchOverlay.style.display = 'none';
    }
  });

  // ESC 키로 닫기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') searchOverlay.style.display = 'none';
  });

  // 인기 태그 클릭
  searchOverlay.querySelectorAll('#popular-tags span').forEach(tag => {
    tag.addEventListener('click', () => {
      document.getElementById('search-input').value = tag.textContent;
      showToast(`🔍 "${tag.textContent}" 검색 결과를 불러옵니다`);
      setTimeout(() => searchOverlay.style.display = 'none', 800);
    });
  });

  // Nav에 버튼 추가
  const navRight = nav.querySelector('.nav-right');
  if (navRight) navRight.prepend(searchBtn);
}


// ── 9. 숫자 카운터 애니메이션 ─────────────────────────────
function initCounter() {
  const counters = document.querySelectorAll('.stat-num');
  
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (!entry.isIntersecting) return;
      
      const el = entry.target;
      const text = el.textContent;
      
      // 숫자 추출 (예: "2.4M+" → 2.4, "98%" → 98)
      const match = text.match(/([\d.]+)/);
      if (!match) return;
      
      const target = parseFloat(match[1]);
      const suffix = text.replace(match[1], ''); // "M+", "%" 등
      let current = 0;
      const duration = 1500; // 1.5초
      const step = target / (duration / 16); // 60fps

      const timer = setInterval(() => {
        current += step;
        if (current >= target) {
          current = target;
          clearInterval(timer);
        }
        // 소수점 처리
        el.textContent = (Number.isInteger(target) 
          ? Math.floor(current) 
          : current.toFixed(1)) + suffix;
      }, 16);

      observer.unobserve(el);
    });
  }, { threshold: 0.5 });

  counters.forEach(el => observer.observe(el));
}


// ── 10. 카드 클릭 리플(파문) 효과 ────────────────────────
function initCardRipple() {
  document.querySelectorAll('.card, .topic-card, .fun-card').forEach(card => {
    card.style.position = 'relative';
    card.style.overflow = 'hidden';
    
    card.addEventListener('click', (e) => {
      const rect = card.getBoundingClientRect();
      const x = e.clientX - rect.left;
      const y = e.clientY - rect.top;

      const ripple = document.createElement('div');
      ripple.style.cssText = `
        position: absolute;
        left: ${x}px;
        top: ${y}px;
        width: 0;
        height: 0;
        background: rgba(79, 70, 229, 0.15);
        border-radius: 50%;
        transform: translate(-50%, -50%);
        animation: rippleEffect 0.6s ease-out forwards;
        pointer-events: none;
      `;
      card.appendChild(ripple);
      setTimeout(() => ripple.remove(), 700);
    });
  });

  // 리플 keyframe 추가
  const style = document.createElement('style');
  style.textContent = `
    @keyframes rippleEffect {
      to {
        width: 300px;
        height: 300px;
        opacity: 0;
      }
    }
  `;
  document.head.appendChild(style);
}


// ── 11. 맨 위로 스크롤 버튼 ──────────────────────────────
function initScrollToTop() {
  const btn = document.createElement('button');
  btn.innerHTML = '↑';
  btn.id = 'scroll-top-btn';
  btn.style.cssText = `
    position: fixed;
    bottom: 30px;
    right: 30px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: linear-gradient(135deg, #4F46E5, #06B6D4);
    color: white;
    font-size: 1.2em;
    font-weight: 700;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(79,70,229,0.4);
    opacity: 0;
    transform: translateY(20px);
    transition: all 0.3s;
    z-index: 1000;
  `;
  document.body.appendChild(btn);

  // 스크롤 300px 이상이면 버튼 표시
  window.addEventListener('scroll', () => {
    if (window.scrollY > 300) {
      btn.style.opacity = '1';
      btn.style.transform = 'translateY(0)';
    } else {
      btn.style.opacity = '0';
      btn.style.transform = 'translateY(20px)';
    }
  });

  // 클릭 시 맨 위로
  btn.addEventListener('click', () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
}


// ── 12. 모바일 햄버거 메뉴 ───────────────────────────────
function initMobileMenu() {
  const nav = document.querySelector('.nav');
  const navLinks = document.querySelector('.nav-links');
  if (!nav || !navLinks) return;

  // 햄버거 버튼 생성
  const hamburger = document.createElement('button');
  hamburger.id = 'hamburger';
  hamburger.innerHTML = '☰';
  hamburger.style.cssText = `
    display: none;
    background: none;
    border: none;
    font-size: 1.5em;
    cursor: pointer;
    color: #111827;
  `;
  nav.appendChild(hamburger);

  // 모바일 메뉴 패널
  const mobileMenu = document.createElement('div');
  mobileMenu.id = 'mobile-menu';
  mobileMenu.style.cssText = `
    display: none;
    position: fixed;
    top: 64px;
    left: 0;
    right: 0;
    background: white;
    border-bottom: 1px solid #e5e7eb;
    padding: 1.5em 2em;
    z-index: 999;
    box-shadow: 0 8px 30px rgba(0,0,0,0.1);
    flex-direction: column;
    gap: 1em;
  `;
  mobileMenu.innerHTML = `
    <a style="font-size:1em;color:#374151;font-weight:500;cursor:pointer;">🏠 홈</a>
    <a style="font-size:1em;color:#374151;font-weight:500;cursor:pointer;">🔥 트렌드</a>
    <a style="font-size:1em;color:#374151;font-weight:500;cursor:pointer;">💡 꿀팁</a>
    <a style="font-size:1em;color:#374151;font-weight:500;cursor:pointer;">😄 재미</a>
    <a style="font-size:1em;color:#374151;font-weight:500;cursor:pointer;">💬 커뮤니티</a>
    <hr style="border-color:#f1f5f9;">
    <button style="background:linear-gradient(135deg,#4F46E5,#06B6D4);color:white;border:none;border-radius:30px;padding:10px;font-size:1em;font-weight:700;cursor:pointer;width:100%;">
      🚀 무료 회원가입
    </button>
  `;
  document.body.appendChild(mobileMenu);

  // 토글
  let menuOpen = false;
  hamburger.addEventListener('click', () => {
    menuOpen = !menuOpen;
    hamburger.innerHTML = menuOpen ? '✕' : '☰';
    mobileMenu.style.display = menuOpen ? 'flex' : 'none';
  });

  // 반응형 CSS
  const style = document.createElement('style');
  style.textContent = `
    @media (max-width: 768px) {
      #hamburger { display: block !important; }
      .nav-links { display: none !important; }
      .nav-right { display: none !important; }
    }
  `;
  document.head.appendChild(style);
}


// ── 13. 다크모드 토글 ────────────────────────────────────
function initDarkMode() {
  // 다크모드 버튼 생성
  const toggle = document.createElement('button');
  toggle.id = 'dark-toggle';
  toggle.innerHTML = '🌙';
  toggle.style.cssText = `
    position: fixed;
    bottom: 90px;
    right: 30px;
    width: 48px;
    height: 48px;
    border-radius: 50%;
    background: #1e293b;
    color: white;
    font-size: 1.2em;
    border: none;
    cursor: pointer;
    box-shadow: 0 4px 20px rgba(0,0,0,0.2);
    z-index: 1000;
    transition: all 0.3s;
  `;
  document.body.appendChild(toggle);

  // 다크모드 CSS
  const darkStyle = document.createElement('style');
  darkStyle.id = 'dark-mode-style';
  darkStyle.textContent = `
    body.dark-mode {
      background: #0f172a !important;
      color: #e2e8f0 !important;
    }
    body.dark-mode .nav {
      background: rgba(15,23,42,0.98) !important;
      border-bottom-color: #1e293b !important;
    }
    body.dark-mode .card,
    body.dark-mode .rank-list,
    body.dark-mode .comm-posts,
    body.dark-mode .comm-hot {
      background: #1e293b !important;
      border-color: #334155 !important;
      color: #e2e8f0 !important;
    }
    body.dark-mode .card-title,
    body.dark-mode .rank-title {
      color: #f1f5f9 !important;
    }
    body.dark-mode .sec-alt {
      background: #0f172a !important;
    }
    body.dark-mode .stats-bar {
      background: #1e293b !important;
      border-color: #334155 !important;
    }
  `;
  document.head.appendChild(darkStyle);

  let isDark = false;
  toggle.addEventListener('click', () => {
    isDark = !isDark;
    document.body.classList.toggle('dark-mode', isDark);
    toggle.innerHTML = isDark ? '☀️' : '🌙';
    toggle.style.background = isDark ? '#f59e0b' : '#1e293b';
    showToast(isDark ? '🌙 다크모드 ON' : '☀️ 라이트모드 ON');
    // 로컬스토리지 저장
    localStorage.setItem('darkMode', isDark);
  });

  // 페이지 로드 시 저장된 설정 적용
  if (localStorage.getItem('darkMode') === 'true') {
    isDark = true;
    document.body.classList.add('dark-mode');
    toggle.innerHTML = '☀️';
    toggle.style.background = '#f59e0b';
  }
}


// ── 14. 토스트 메시지 (공통 유틸) ────────────────────────
function showToast(message, duration = 2500) {
  // 기존 토스트 제거
  document.querySelectorAll('.toast-msg').forEach(t => t.remove());

  const toast = document.createElement('div');
  toast.className = 'toast-msg';
  toast.textContent = message;
  toast.style.cssText = `
    position: fixed;
    bottom: 40px;
    left: 50%;
    transform: translateX(-50%) translateY(20px);
    background: #111827;
    color: white;
    padding: 12px 24px;
    border-radius: 50px;
    font-size: 0.9em;
    font-weight: 500;
    z-index: 99999;
    opacity: 0;
    transition: all 0.3s ease;
    white-space: nowrap;
    box-shadow: 0 8px 30px rgba(0,0,0,0.2);
  `;
  document.body.appendChild(toast);

  // 등장
  setTimeout(() => {
    toast.style.opacity = '1';
    toast.style.transform = 'translateX(-50%) translateY(0)';
  }, 10);

  // 사라짐
  setTimeout(() => {
    toast.style.opacity = '0';
    toast.style.transform = 'translateX(-50%) translateY(10px)';
    setTimeout(() => toast.remove(), 300);
  }, duration);
}