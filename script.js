const openInvitationBtn = document.getElementById('openInvitation');
const openingScreen = document.getElementById('openingScreen');
const mainContent = document.getElementById('mainContent');
const bgMusic = document.getElementById('bgMusic');
const musicToggle = document.getElementById('musicToggle');
const rsvpForm = document.getElementById('rsvpForm');
const rsvpResult = document.getElementById('rsvpResult');
const copyRek = document.getElementById('copyRek');
const copyInfo = document.getElementById('copyInfo');
const galleryItems = document.querySelectorAll('.gallery-item');
const lightbox = document.getElementById('lightbox');
const lightboxImage = document.getElementById('lightboxImage');
const closeLightbox = document.getElementById('closeLightbox');
const sections = document.querySelectorAll('main section[id]');
const navLinks = document.querySelectorAll('.nav-link');

const targetDate = new Date('2025-04-15T13:00:00+08:00').getTime();
let musicPlaying = false;

document.body.classList.add('no-scroll');

function getGuestNameFromURL() {
  const params = new URLSearchParams(window.location.search);
  const to = params.get('to') || params.get('nama') || params.get('guest');
  if (to) {
    document.getElementById('guestName').textContent = decodeURIComponent(to.replace(/\+/g, ' '));
  }
}

function startCountdown() {
  const daysEl = document.getElementById('days');
  const hoursEl = document.getElementById('hours');
  const minutesEl = document.getElementById('minutes');
  const secondsEl = document.getElementById('seconds');

  const timer = setInterval(() => {
    const now = Date.now();
    const distance = targetDate - now;

    if (distance <= 0) {
      daysEl.textContent = '00';
      hoursEl.textContent = '00';
      minutesEl.textContent = '00';
      secondsEl.textContent = '00';
      clearInterval(timer);
      return;
    }

    const days = Math.floor(distance / (1000 * 60 * 60 * 24));
    const hours = Math.floor((distance / (1000 * 60 * 60)) % 24);
    const minutes = Math.floor((distance / (1000 * 60)) % 60);
    const seconds = Math.floor((distance / 1000) % 60);

    daysEl.textContent = String(days).padStart(2, '0');
    hoursEl.textContent = String(hours).padStart(2, '0');
    minutesEl.textContent = String(minutes).padStart(2, '0');
    secondsEl.textContent = String(seconds).padStart(2, '0');
  }, 1000);
}

function setupRevealAnimation() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('visible');
      }
    });
  }, { threshold: 0.18 });

  document.querySelectorAll('.reveal').forEach((item) => observer.observe(item));
}

function toggleMusic() {
  const audioSource = bgMusic.querySelector('source')?.getAttribute('src');
  if (!audioSource) {
    alert('Tambahkan file musik Anda pada elemen <audio>.');
    return;
  }

  if (musicPlaying) {
    bgMusic.pause();
    musicToggle.textContent = '♫';
  } else {
    bgMusic.play().then(() => {
      musicToggle.textContent = '❚❚';
    }).catch(() => {
      alert('Browser menahan autoplay. Klik lagi untuk memulai musik.');
    });
  }

  musicPlaying = !musicPlaying;
}

function setupGallery() {
  galleryItems.forEach((item) => {
    item.addEventListener('click', () => {
      lightboxImage.src = item.src;
      lightbox.classList.add('active');
      document.body.classList.add('no-scroll');
    });
  });
}

function closeGallery() {
  lightbox.classList.remove('active');
  document.body.classList.remove('no-scroll');
}

function handleRSVP(event) {
  event.preventDefault();
  const name = document.getElementById('name').value.trim();
  const attendance = document.getElementById('attendance').value;
  const message = document.getElementById('message').value.trim();

  rsvpResult.innerHTML = `Terima kasih <strong>${name}</strong>. Status Anda: <strong>${attendance}</strong>${message ? `<br>Ucapan: “${message}”` : ''}`;
  rsvpForm.reset();
}

function copyAccountNumber() {
  navigator.clipboard.writeText('1234567890').then(() => {
    copyInfo.textContent = 'Nomor rekening berhasil disalin.';
  }).catch(() => {
    copyInfo.textContent = 'Gagal menyalin. Silakan copy manual: 1234567890';
  });
}

function updateActiveNav() {
  const scrollY = window.scrollY + 140;

  sections.forEach((section) => {
    const top = section.offsetTop;
    const height = section.offsetHeight;
    const id = section.getAttribute('id');

    if (scrollY >= top && scrollY < top + height) {
      navLinks.forEach((link) => link.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${id}"]`);
      if (active) active.classList.add('active');
    }
  });
}

openInvitationBtn.addEventListener('click', () => {
  openingScreen.classList.add('hidden');
  mainContent.classList.remove('hidden');
  document.body.classList.remove('no-scroll');
  window.scrollTo({ top: 0, behavior: 'smooth' });
});

musicToggle.addEventListener('click', toggleMusic);
rsvpForm.addEventListener('submit', handleRSVP);
copyRek.addEventListener('click', copyAccountNumber);
closeLightbox.addEventListener('click', closeGallery);

lightbox.addEventListener('click', (e) => {
  if (e.target === lightbox) closeGallery();
});

document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') closeGallery();
});

window.addEventListener('scroll', updateActiveNav);

getGuestNameFromURL();
startCountdown();
setupRevealAnimation();
setupGallery();
updateActiveNav();
