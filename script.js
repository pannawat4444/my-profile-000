// 1) ปุ่มทักทายในหน้าแรก (index.html)
const greetingBtn = document.getElementById('greetingBtn');
const message = document.getElementById('greetingMessage');

if (greetingBtn && message) {
  greetingBtn.addEventListener('click', function () {
    message.textContent = 'สวัสดีครับ ยินดีที่ได้รู้จักครับ';
    message.classList.remove('is-pop');
    // บังคับ reflow เล็กน้อยเพื่อให้แอนิเมชันเล่นซ้ำได้ทุกครั้งที่กด
    void message.offsetWidth;
    message.classList.add('is-pop');
  });
}

// 2) ปุ่มแสดง/ซ่อนรหัสผ่านในหน้าสมัครสมาชิก (register.html)
const togglePasswordBtn = document.getElementById('togglePassword');
const passwordInput = document.getElementById('reg-password');

if (togglePasswordBtn && passwordInput) {
  togglePasswordBtn.addEventListener('click', function () {
    const isHidden = passwordInput.type === 'password';
    passwordInput.type = isHidden ? 'text' : 'password';
    togglePasswordBtn.textContent = isHidden ? 'ซ่อน' : 'แสดง';
    togglePasswordBtn.setAttribute(
      'aria-label',
      isHidden ? 'ซ่อนรหัสผ่าน' : 'แสดงรหัสผ่าน'
    );
    togglePasswordBtn.setAttribute('aria-pressed', String(isHidden));
  });
}

// 3) จัดการการส่งและล้างแบบฟอร์มสมัครสมาชิก (register.html)
const registerForm = document.getElementById('registerForm');
const formStatus = document.getElementById('formStatus');

if (registerForm && formStatus) {
  registerForm.addEventListener('submit', function (event) {
    event.preventDefault();

    const fullname = document.getElementById('reg-fullname').value.trim();
    const email = document.getElementById('reg-email').value.trim();
    const phone = document.getElementById('reg-phone').value.trim();
    const birthdate = document.getElementById('reg-birthdate').value;

    const educationSelect = document.getElementById('reg-education');
    const selectedEducation =
      educationSelect.options[educationSelect.selectedIndex]?.text || '-';

    const selectedGenderInput = registerForm.querySelector(
      'input[name="gender"]:checked'
    );
    const selectedGenderLabel = selectedGenderInput
      ? selectedGenderInput.closest('label')?.textContent.trim() || '-'
      : '-';

    const checkedHobbies = Array.from(
      registerForm.querySelectorAll('input[name="hobbies"]:checked')
    ).map(function (input) {
      return input.closest('label')?.textContent.trim() || input.value;
    });

    const summaryItems = [
      ['ชื่อ-นามสกุล', fullname],
      ['อีเมล', email],
      ['เบอร์โทรศัพท์', phone],
      ['วันเดือนปีเกิด', birthdate],
      ['เพศ', selectedGenderLabel],
      ['ระดับการศึกษา', selectedEducation],
      [
        'งานอดิเรก',
        checkedHobbies.length > 0 ? checkedHobbies.join(', ') : 'ไม่ได้ระบุ',
      ],
    ];

    // สร้างเนื้อหาด้วย DOM API เพื่อความปลอดภัย (ไม่ใช้ innerHTML กับข้อมูลที่ผู้ใช้กรอก)
    formStatus.textContent = '';

    const heading = document.createElement('h2');
    heading.textContent = 'สมัครสมาชิกสำเร็จ';
    formStatus.appendChild(heading);

    const intro = document.createElement('p');
    intro.textContent =
      'ระบบบันทึกข้อมูลเบื้องต้นเรียบร้อยแล้ว (ตัวอย่างหน้าเว็บแบบ Static ยังไม่ได้เชื่อมฐานข้อมูล):';
    formStatus.appendChild(intro);

    const list = document.createElement('ul');
    summaryItems.forEach(function ([label, value]) {
      const li = document.createElement('li');
      const strong = document.createElement('strong');
      strong.textContent = label + ': ';
      li.appendChild(strong);
      li.appendChild(document.createTextNode(value));
      list.appendChild(li);
    });
    formStatus.appendChild(list);

    formStatus.hidden = false;
    formStatus.scrollIntoView({ behavior: 'smooth', block: 'nearest' });
  });

  registerForm.addEventListener('reset', function () {
    formStatus.hidden = true;
    formStatus.textContent = '';

    if (passwordInput && togglePasswordBtn) {
      passwordInput.type = 'password';
      togglePasswordBtn.textContent = 'แสดง';
      togglePasswordBtn.setAttribute('aria-label', 'แสดงรหัสผ่าน');
      togglePasswordBtn.setAttribute('aria-pressed', 'false');
    }
  });
}

// 4) เอฟเฟกต์ Header แบบ Glass เมื่อเลื่อนหน้าจอ
const siteHeader = document.getElementById('siteHeader');
if (siteHeader) {
  const updateHeaderState = function () {
    siteHeader.classList.toggle('is-scrolled', window.scrollY > 24);
  };
  updateHeaderState();
  window.addEventListener('scroll', updateHeaderState, { passive: true });
}

// 5) แอนิเมชัน Scroll Reveal (เคารพ prefers-reduced-motion)
const prefersReducedMotion = window.matchMedia(
  '(prefers-reduced-motion: reduce)'
).matches;
const revealItems = Array.from(document.querySelectorAll('[data-reveal]'));

if (
  revealItems.length > 0 &&
  'IntersectionObserver' in window &&
  !prefersReducedMotion
) {
  document.documentElement.classList.add('js-anim');

  const revealObserver = new IntersectionObserver(
    function (entries, observer) {
      entries.forEach(function (entry) {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.05,
      rootMargin: '0px 0px -28px 0px',
    }
  );

  revealItems.forEach(function (el) {
    const rect = el.getBoundingClientRect();
    if (rect.top < window.innerHeight * 0.95) {
      el.classList.add('is-visible');
    } else {
      revealObserver.observe(el);
    }
  });
}

// 6) เอฟเฟกต์แสง Spotlight ติดตามเมาส์บนการ์ด (เฉพาะอุปกรณ์ที่มีเมาส์)
if (
  window.matchMedia('(hover: hover) and (pointer: fine)').matches &&
  !prefersReducedMotion
) {
  const spotlightCards = document.querySelectorAll('[data-spotlight]');
  spotlightCards.forEach(function (card) {
    card.addEventListener('pointermove', function (event) {
      const rect = card.getBoundingClientRect();
      const x = ((event.clientX - rect.left) / rect.width) * 100;
      const y = ((event.clientY - rect.top) / rect.height) * 100;
      card.style.setProperty('--mx', x.toFixed(2) + '%');
      card.style.setProperty('--my', y.toFixed(2) + '%');
    });
  });
}

// 7) Scrollspy: เลื่อนแถบไฟเรืองแสงบนเมนู pill ด้านบนตาม Section ที่กำลังดู
const navLinks = Array.from(
  document.querySelectorAll('.site-nav a[href^="#"]')
);
if (navLinks.length > 0 && 'IntersectionObserver' in window) {
  const sectionMap = new Map();
  navLinks.forEach(function (link) {
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (target) {
      sectionMap.set(target, link);
    }
  });

  if (sectionMap.size > 0) {
    const spyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting) {
            const activeLink = sectionMap.get(entry.target);
            if (!activeLink) return;
            navLinks.forEach(function (link) {
              link.classList.toggle('is-active', link === activeLink);
            });
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0,
      }
    );

    sectionMap.forEach(function (_link, section) {
      spyObserver.observe(section);
    });
  }
}

window.testConnection = async function testConnection() {
  try {
    const { data, error } = await window.supabaseClient
      .from('profiles').select('id, full_name, nickname, bio')
      .order('id', { ascending: true }).limit(1).maybeSingle();
    if (error) throw error;
    if (!data) return console.warn("⚠️ ไม่พบแถวที่อ่านได้ใน profiles");
    console.log("✅ เชื่อมต่อ Supabase สำเร็จ");
    console.log("✅ อ่านข้อมูลจากตาราง profiles สำเร็จ");
    console.log(data);
  } catch (error) {
    console.error("❌ เชื่อมต่อหรืออ่านข้อมูลไม่สำเร็จ", error.message);
  }
};
window.testConnection();
