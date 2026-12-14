(() => {
  const $ = (id) => document.getElementById(id);
  const site = $("invitationSite");
  const welcome = document.querySelector(".welcome");
  const openButton = $("openInvitation");
  const music = $("backgroundMusic");
  const musicToggle = $("musicToggle");
  const musicLabel = $("musicLabel");
  const langToggle = $("languageToggle");
  let language = "en";
  let musicOn = false;
  let slideshowTimer = null;
  let currentPhoto = 0;
  const photos = ["assets/deacon-1.jpg", "assets/deacon-2.jpg"];

  function setLanguage(next) {
    language = next;
    document.body.classList.toggle("lang-ml", language === "ml");
    document.documentElement.lang = language;
    document.querySelectorAll("[data-en][data-ml]").forEach((node) => {
      node.innerHTML = node.dataset[language];
    });
    langToggle.textContent = language === "en" ? "മലയാളം" : "English";
    musicLabel.textContent = language === "en" ? (musicOn ? "Music On" : "Music Off") : (musicOn ? "സംഗീതം ഓൺ" : "സംഗീതം ഓഫ്");
  }

  function fadeAudio(target, duration = 900) {
    const start = music.volume;
    const steps = 18;
    let step = 0;
    const timer = setInterval(() => {
      step++;
      music.volume = Math.max(0, Math.min(1, start + (target - start) * (step / steps)));
      if (step >= steps) {
        clearInterval(timer);
        if (target === 0 && !musicOn) music.pause();
      }
    }, duration / steps);
  }

  async function toggleMusic(force) {
    const shouldPlay = typeof force === "boolean" ? force : !musicOn;
    if (shouldPlay) {
      try {
        musicOn = true;
        music.volume = 0;
        await music.play();
        fadeAudio(0.22);
      } catch (error) {
        musicOn = false;
        alert(language === "en"
          ? "Add a licensed audio file at assets/sacred-instrumental.mp3 to enable music."
          : "സംഗീതം ലഭിക്കാൻ assets/sacred-instrumental.mp3 എന്ന പേരിൽ ലൈസൻസുള്ള ഓഡിയോ ഫയൽ ചേർക്കുക.");
      }
    } else {
      musicOn = false;
      fadeAudio(0);
    }
    musicToggle.setAttribute("aria-pressed", String(musicOn));
    musicLabel.textContent = language === "en" ? (musicOn ? "Music On" : "Music Off") : (musicOn ? "സംഗീതം ഓൺ" : "സംഗീതം ഓഫ്");
  }

  function openSite() {
    if (site.classList.contains("open")) return;
    site.classList.add("open");
    site.setAttribute("aria-hidden", "false");
    welcome.classList.add("welcome-closed");
    welcome.style.transition = "opacity .8s ease, transform .8s ease";
    welcome.style.opacity = "0";
    welcome.style.transform = "scale(1.025)";
    window.setTimeout(() => {
      welcome.style.display = "none";
      window.scrollTo({ top: 0, behavior: "smooth" });
    }, 820);
    toggleMusic(true);
    startSlideshow();
  }

  function startSlideshow() {
    const img = $("deaconSlideshow");
    if (!img || slideshowTimer) return;
    slideshowTimer = setInterval(() => {
      currentPhoto = (currentPhoto + 1) % photos.length;
      img.style.opacity = "0";
      setTimeout(() => {
        img.src = photos[currentPhoto];
        img.onload = () => { img.style.opacity = "1"; };
      }, 650);
    }, 5000);
  }

  openButton.addEventListener("click", openSite);
  langToggle.addEventListener("click", () => setLanguage(language === "en" ? "ml" : "en"));
  musicToggle.addEventListener("click", () => toggleMusic());
  const eucharist = $("eucharistArt");
  const revealGallery = () => $("gallery").scrollIntoView({ behavior: "smooth", block: "center" });
  eucharist.addEventListener("click", revealGallery);
  eucharist.addEventListener("keydown", (event) => {
    if (event.key === "Enter" || event.key === " ") { event.preventDefault(); revealGallery(); }
  });

  // Countdown target is 09:15 AM India Standard Time (UTC+05:30).
  const target = Date.parse("2026-12-30T09:15:00+05:30");
  const pad = (n) => String(n).padStart(2, "0");
  function updateCountdown() {
    let remaining = Math.max(0, target - Date.now());
    const days = Math.floor(remaining / 86400000); remaining %= 86400000;
    const hours = Math.floor(remaining / 3600000); remaining %= 3600000;
    const minutes = Math.floor(remaining / 60000); remaining %= 60000;
    const seconds = Math.floor(remaining / 1000);
    $("days").textContent = pad(days);
    $("hours").textContent = pad(hours);
    $("minutes").textContent = pad(minutes);
    $("seconds").textContent = pad(seconds);
    if (target <= Date.now()) document.querySelector(".countdown-note").textContent =
      language === "en" ? "The sacred celebration day has arrived." : "പുണ്യദിനം വന്നെത്തിയിരിക്കുന്നു.";
  }
  updateCountdown();
  setInterval(updateCountdown, 1000);
  setLanguage("en");
})();