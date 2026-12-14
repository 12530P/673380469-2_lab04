function app() {
  return {
    dark: false,
    mm: false,
    sc: false,
    s: 'about',
    init() {
      const onScroll = () => {
        this.sc = window.scrollY > 24;
        const sections = ['about', 'favorites', 'academic', 'location', 'contact'];
        for (const id of sections) {
          const el = document.getElementById(id);
          if (!el) continue;
          const top = el.getBoundingClientRect().top;
          if (top <= 160 && top + el.offsetHeight > 160) {
            this.s = id;
            break;
          }
        }
      };
      window.addEventListener('scroll', onScroll, { passive: true });
      onScroll();

      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('in');
            }
          });
        },
        { threshold: 0.1 }
      );
      document.querySelectorAll('.reveal').forEach((el) => observer.observe(el));
    }
  };
}

window.addEventListener('DOMContentLoaded', function () {
  let interactions = 0;
  const counterEl = document.getElementById('click-counter');

  function trackAction() {
    interactions += 1;
    if (counterEl) {
      counterEl.textContent = 'DOM Interactions: ' + interactions;
    }
  }

  window.trackProfileAction = trackAction;

  const mainTitle = document.getElementById('main-title');
  if (mainTitle) {
    mainTitle.textContent = 'Patcharapon Profile';
  }

  const domStatus = document.getElementById('dom-status');
  if (domStatus) {
    domStatus.textContent = 'Updated with JavaScript DOM';
  }

  const w3Link = document.getElementById('w3-link');
  if (w3Link) {
    w3Link.textContent = 'Explore JavaScript Reference (W3Schools) →';
    w3Link.href = 'https://www.w3schools.com/js/';
  }

  const foodList = document.getElementById('food-list');
  if (foodList) {
    const extraFood = document.createElement('li');
    extraFood.textContent = 'Som Tum';
    foodList.appendChild(extraFood);
  }

  const skillList = document.getElementById('skill-list');
  if (skillList) {
    const extraSkill = document.createElement('li');
    extraSkill.textContent = 'JavaScript DOM & Interactive UI';
    skillList.appendChild(extraSkill);
  }

  const gpaTable = document.getElementById('gpa-table');
  if (gpaTable) {
    const tbody = gpaTable.querySelector('tbody') || gpaTable;
    const newRow = tbody.insertRow(-1);
    newRow.innerHTML =
      '<td class="py-3 px-4">3</td><td class="py-3 px-4">Patcharapon K.</td><td class="py-3 px-4">4.00</td>';
  }

  const greetings = [
    'SaWaDiKa ✨',
    'Welcome to My World 💜',
    'Golden Vibe Only 🌟',
    'Have a Great Day! 🚀'
  ];
  let greetIdx = 0;
  const greetBtn = document.getElementById('shuffle-greeting-btn');
  const greetEl = document.getElementById('greeting-text');
  if (greetBtn && greetEl) {
    greetBtn.addEventListener('click', function () {
      greetIdx = (greetIdx + 1) % greetings.length;
      greetEl.textContent = greetings[greetIdx];
      trackAction();
    });
  }

  const pulseBtn = document.getElementById('pulse-photo-btn');
  const profileImg = document.getElementById('profile-img');
  let glowing = false;
  if (pulseBtn && profileImg) {
    pulseBtn.addEventListener('click', function () {
      glowing = !glowing;
      profileImg.style.boxShadow = glowing
        ? '0 0 28px rgba(244, 114, 182, 0.8), 0 0 50px rgba(192, 132, 252, 0.65)'
        : '0 12px 28px rgba(0, 0, 0, 0.25)';
      profileImg.style.transform = glowing ? 'scale(1.04)' : 'scale(1)';
      trackAction();
    });
  }

  const addFoodBtn = document.getElementById('add-food-btn');
  const newFoodInput = document.getElementById('new-food-input');
  if (addFoodBtn && newFoodInput && foodList) {
    addFoodBtn.addEventListener('click', function () {
      const val = newFoodInput.value.trim();
      if (val !== '') {
        const li = document.createElement('li');
        li.textContent = val;
        foodList.appendChild(li);
        newFoodInput.value = '';
        trackAction();
      }
    });
  }

  const addSkillBtn = document.getElementById('add-skill-btn');
  const newSkillInput = document.getElementById('new-skill-input');
  if (addSkillBtn && newSkillInput && skillList) {
    addSkillBtn.addEventListener('click', function () {
      const val = newSkillInput.value.trim();
      if (val !== '') {
        const li = document.createElement('li');
        li.textContent = val;
        skillList.appendChild(li);
        newSkillInput.value = '';
        trackAction();
      }
    });
  }
});