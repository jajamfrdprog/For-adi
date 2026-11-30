// Personalize these details first; the photo captions and story beats are below.
const loveLetterConfig = {
  herName: "Adi",
  nickname: "baby",
  yourName: "Ja",
  music: {
    tracks: [
      { id: "purple-rain", title: "Purple Rain", file: "music/Purple Rain (Theme) - Blake Wares (Official Audio).mp3" },
      { id: "all-i-need-to-hear", title: "All I Need to Hear", file: "music/The 1975 - All I Need To Hear (Lyrics).mp3" }
    ]
  },
  artwork: {
    rainGif: "",
    snoopyImage: "images/snoopy/snoopy 2.jpg",
    heroSnoopyImage: "images/snoopy/snoopy.jpg"
  },

  captions: {
    her1: "How can someone be this beautiful?",
    her2: "My favorite smile.",
    her3: "The person who makes my heart happy.",
    her4: "Simply you.",
    her5: "My favorite girl. ♡",

    together1: "One of my favorite memories.",
    together2: "Just us.",
    together3: "A moment I'll always keep.",
    together4: "I wish I could pause this moment.",
    together5: "Another memory with my favorite person.",
    together6: "A little moment, a lot of love.",
    together7: "My favorite place is beside you.",
    together8: "Us, exactly as we are.",
    together9: "A day I want to remember.",
    together10: "Still smiling about this one.",
    together11: "Here's to all the memories still to come. ♡"
  },

  timeline: [
    "The first time we talked",
    "The day we finally met",
    "Those first weeks together",
    "All the little memories",
    "Us, as we are",
    "Still choosing each other",
    "Our next chapter..."
  ]
};

const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const photoRecords = [];
document.body.classList.add("js-ready");

function setPersonalDetails() {
  document.title = `For ${loveLetterConfig.herName} — Our Little Story ♡`;
  document.querySelectorAll("[data-her-name]").forEach((element) => {
    element.textContent = loveLetterConfig.herName;
  });
  document.querySelectorAll("[data-nickname]").forEach((element) => {
    element.textContent = loveLetterConfig.nickname;
  });
  document.querySelectorAll("[data-your-name]").forEach((element) => {
    element.textContent = loveLetterConfig.yourName;
  });
}

function setupOpeningArtwork() {
  const { rainGif, snoopyImage, heroSnoopyImage } = loveLetterConfig.artwork;
  const opening = document.getElementById("home");
  const status = document.getElementById("artwork-status");

  function showError(message) {
    status.textContent = message;
    status.hidden = false;
  }

  function loadImage(path, selectors, isRainBackground) {
    if (!path) return;
    selectors.forEach((selector) => {
      const image = document.querySelector(selector);
      image.addEventListener("load", () => {
        image.hidden = false;
        if (isRainBackground) opening.classList.add("has-rain-media");
      }, { once: true });
      image.addEventListener("error", () => {
        image.hidden = true;
        if (isRainBackground) opening.classList.remove("has-rain-media");
        showError(`Couldn't load ${path}. Check the image path and format.`);
      }, { once: true });
      image.src = path;
    });
  }

  loadImage(rainGif, [".opening-rain-gif"], true);
  loadImage(snoopyImage, [".opening-snoopy-art"], false);
  loadImage(heroSnoopyImage, [".hero-snoopy-art"], false);
}

function createPhotoCard(key, group) {
  const caption = loveLetterConfig.captions[key];
  const figure = document.createElement("figure");
  figure.className = group === "her" ? "polaroid reveal" : "memory-card reveal";
  figure.tabIndex = 0;
  figure.setAttribute("role", "button");
  figure.setAttribute("aria-label", `Open photo: ${caption}`);
  figure.dataset.photoIndex = String(photoRecords.length);

  if (group === "us") {
    const tape = document.createElement("span");
    tape.className = "memory-tape";
    tape.setAttribute("aria-hidden", "true");
    figure.append(tape);
  }

  const img = document.createElement("img");
  img.src = `images/${key}.jpg`;
  img.alt = group === "her" ? `Photo of ${loveLetterConfig.herName}: ${caption}` : `A memory with ${loveLetterConfig.herName}: ${caption}`;
  img.loading = "lazy";
  img.decoding = "async";
  img.addEventListener("error", () => {
    img.alt = `Photo placeholder for ${key}. Add images/${key}.jpg to replace it.`;
    figure.classList.add("photo-missing");
  }, { once: true });

  const figcaption = document.createElement("figcaption");
  figcaption.textContent = caption;
  figure.append(img, figcaption);
  photoRecords.push({ src: img.src, alt: img.alt, caption });
  return figure;
}

function renderGalleries() {
  const herGallery = document.getElementById("her-gallery");
  const memoriesGallery = document.getElementById("memories-gallery");

  for (let index = 1; index <= 5; index += 1) {
    herGallery.append(createPhotoCard(`her${index}`, "her", index));
  }
  for (let index = 1; index <= 11; index += 1) {
    memoriesGallery.append(createPhotoCard(`together${index}`, "us", index));
  }
}

function renderTimeline() {
  const timeline = document.getElementById("timeline-list");
  loveLetterConfig.timeline.forEach((chapter, index) => {
    const item = document.createElement("li");
    item.className = "timeline-item";
    const dot = document.createElement("span");
    dot.className = "timeline-dot";
    dot.setAttribute("aria-hidden", "true");
    dot.textContent = index === loveLetterConfig.timeline.length - 1 ? "♡" : "↓";
    const label = document.createElement("span");
    label.className = "timeline-label";
    label.textContent = chapter;
    item.append(dot, label);
    timeline.append(item);
  });
}

function setupRevealAnimations() {
  const animatedItems = document.querySelectorAll(".reveal, .timeline-item");
  if (reduceMotion || !("IntersectionObserver" in window)) {
    animatedItems.forEach((item) => item.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add("is-visible");
        currentObserver.unobserve(entry.target);
      }
    });
  }, { threshold: 0.13, rootMargin: "0px 0px -35px 0px" });

  animatedItems.forEach((item) => observer.observe(item));
}

function startLetterTyping() {
  const letter = document.getElementById("letter-copy");
  const paragraphs = Array.from(letter.querySelectorAll("p"));
  const originalParagraphs = paragraphs.map((paragraph) => paragraph.textContent);
  let paragraphIndex = 0;
  let characterIndex = 0;

  if (reduceMotion) return;
  letter.classList.add("is-typing");
  paragraphs.forEach((paragraph) => { paragraph.textContent = ""; });
  letter.setAttribute("aria-live", "off");

  function typeNextCharacter() {
    if (paragraphIndex >= paragraphs.length) {
      letter.classList.remove("is-typing");
      letter.removeAttribute("aria-live");
      return;
    }

    const paragraph = paragraphs[paragraphIndex];
    paragraph.classList.add("typing-current");
    paragraph.textContent = originalParagraphs[paragraphIndex].slice(0, characterIndex + 1);
    characterIndex += 1;

    if (characterIndex >= originalParagraphs[paragraphIndex].length) {
      paragraph.classList.remove("typing-current");
      paragraphIndex += 1;
      characterIndex = 0;
    }

    window.setTimeout(typeNextCharacter, 10);
  }

  typeNextCharacter();
}

function setupNavigation() {
  const menuButton = document.querySelector(".menu-toggle");
  const navigation = document.getElementById("site-nav");

  function closeMenu() {
    menuButton.setAttribute("aria-expanded", "false");
    menuButton.setAttribute("aria-label", "Open navigation");
    navigation.classList.remove("is-open");
    document.body.classList.remove("menu-open");
  }

  menuButton.addEventListener("click", () => {
    const isOpen = menuButton.getAttribute("aria-expanded") !== "true";
    menuButton.setAttribute("aria-expanded", String(isOpen));
    menuButton.setAttribute("aria-label", isOpen ? "Close navigation" : "Open navigation");
    navigation.classList.toggle("is-open", isOpen);
    document.body.classList.toggle("menu-open", isOpen);
  });

  navigation.querySelectorAll("a").forEach((link) => link.addEventListener("click", closeMenu));
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape") closeMenu();
  });
}

function setupOpeningAndRestart(startMusic) {
  document.querySelector(".open-letter").addEventListener("click", () => {
    startMusic();
    document.getElementById("hero").scrollIntoView({ behavior: reduceMotion ? "auto" : "smooth" });
  });

  document.querySelector(".start-again").addEventListener("click", () => {
    window.scrollTo({ top: 0, behavior: reduceMotion ? "auto" : "smooth" });
  });
}

function setupProgressIndicator() {
  const progressBar = document.getElementById("scroll-progress-bar");
  let scheduled = false;

  function updateProgress() {
    const scrollableHeight = document.documentElement.scrollHeight - window.innerHeight;
    const progress = scrollableHeight > 0 ? (window.scrollY / scrollableHeight) * 100 : 0;
    progressBar.style.width = `${Math.min(100, Math.max(0, progress))}%`;
    scheduled = false;
  }

  window.addEventListener("scroll", () => {
    if (!scheduled) {
      scheduled = true;
      window.requestAnimationFrame(updateProgress);
    }
  }, { passive: true });
  window.addEventListener("resize", updateProgress);
  updateProgress();
}

function setupLetterObserver() {
  const letterSection = document.getElementById("letter");
  if (!("IntersectionObserver" in window)) {
    startLetterTyping();
    return;
  }

  const observer = new IntersectionObserver((entries, currentObserver) => {
    if (entries.some((entry) => entry.isIntersecting)) {
      startLetterTyping();
      currentObserver.disconnect();
    }
  }, { threshold: 0.25 });
  observer.observe(letterSection);
}

function setupLightbox() {
  const dialog = document.getElementById("lightbox");
  const image = dialog.querySelector(".lightbox-image");
  const caption = dialog.querySelector(".lightbox-caption");
  let activeIndex = 0;

  function showPhoto(index) {
    activeIndex = (index + photoRecords.length) % photoRecords.length;
    const photo = photoRecords[activeIndex];
    image.src = photo.src;
    image.alt = photo.alt;
    caption.textContent = photo.caption;
  }

  function openPhoto(index) {
    showPhoto(index);
    if (typeof dialog.showModal === "function") {
      dialog.showModal();
    } else {
      dialog.setAttribute("open", "");
    }
  }

  document.querySelectorAll(".photo-gallery").forEach((gallery) => {
    gallery.addEventListener("click", (event) => {
      const card = event.target.closest("[data-photo-index]");
      if (card) openPhoto(Number(card.dataset.photoIndex));
    });
    gallery.addEventListener("keydown", (event) => {
      const card = event.target.closest("[data-photo-index]");
      if (card && (event.key === "Enter" || event.key === " ")) {
        event.preventDefault();
        openPhoto(Number(card.dataset.photoIndex));
      }
    });
  });

  dialog.querySelector(".lightbox-close").addEventListener("click", () => dialog.close());
  dialog.querySelector(".lightbox-prev").addEventListener("click", () => showPhoto(activeIndex - 1));
  dialog.querySelector(".lightbox-next").addEventListener("click", () => showPhoto(activeIndex + 1));
  dialog.addEventListener("click", (event) => {
    if (event.target === dialog) dialog.close();
  });
  dialog.addEventListener("keydown", (event) => {
    if (event.key === "ArrowLeft") showPhoto(activeIndex - 1);
    if (event.key === "ArrowRight") showPhoto(activeIndex + 1);
  });
}

function setupMemoryButton() {
  const button = document.getElementById("more-memories");
  const message = document.getElementById("more-memories-message");
  button.addEventListener("click", () => {
    message.hidden = false;
    button.textContent = "More memories to come... ♡";
    button.setAttribute("aria-expanded", "true");
  });
}

function setupHeartInteraction() {
  const button = document.getElementById("heart-button");
  const response = document.getElementById("heart-response");
  const particleLayer = document.getElementById("heart-particles");
  let taps = 0;

  button.addEventListener("click", (event) => {
    taps += 1;
    const bounds = button.getBoundingClientRect();
    const clickX = event.clientX || bounds.left + bounds.width / 2;
    const clickY = event.clientY || bounds.top + bounds.height / 2;
    const messages = taps >= 5
      ? ["Okay... maybe words aren't enough.", "I REALLY, REALLY LOVE YOU. ♡"]
      : taps >= 3
        ? ["Okay... maybe words aren't enough."]
        : ["A little more than yesterday. ♡", "More than all these little hearts. ♡"];
    response.textContent = messages[(taps - 1) % messages.length];

    const x = ((clickX / window.innerWidth) * 100).toFixed(2);
    const y = ((clickY / window.innerHeight) * 100).toFixed(2);
    for (let index = 0; index < 7; index += 1) {
      const particle = document.createElement("span");
      particle.className = "heart-particle";
      particle.textContent = index % 3 === 0 ? "✦" : "♡";
      particle.style.left = `calc(${x}% + ${Math.random() * 46 - 23}px)`;
      particle.style.top = `${y}%`;
      particle.style.setProperty("--drift-x", `${Math.random() * 100 - 50}px`);
      particle.style.setProperty("--turn", `${Math.random() * 70 - 35}deg`);
      particleLayer.append(particle);
      window.setTimeout(() => particle.remove(), 1800);
    }
  });
}

function setupSecretMessage() {
  const button = document.getElementById("secret-button");
  const message = document.getElementById("secret-message");
  button.addEventListener("click", () => {
    const shouldReveal = message.hidden;
    message.hidden = !shouldReveal;
    button.setAttribute("aria-expanded", String(shouldReveal));
    button.textContent = shouldReveal ? "Keep this close ♡" : "Open your little secret";
  });
}

function setupMusicButton() {
  const player = document.querySelector(".music-player");
  const button = document.getElementById("music-button");
  const panel = document.getElementById("music-panel");
  const trackList = document.getElementById("music-track-list");
  const playButton = document.getElementById("music-play-toggle");
  const audio = document.getElementById("background-music");
  const status = document.getElementById("music-status");
  const panelNote = document.querySelector(".music-panel-note");

  let selectedTrack = loveLetterConfig.music.tracks[0];
  const trackButtons = new Map();
  panelNote.textContent = `Add your own MP3s at ${loveLetterConfig.music.tracks.map((track) => track.file).join(" and ")} to play offline.`;

  loveLetterConfig.music.tracks.forEach((track) => {
    const trackButton = document.createElement("button");
    trackButton.className = "music-track-button";
    trackButton.type = "button";
    trackButton.dataset.trackId = track.id;
    trackButton.setAttribute("aria-pressed", "false");
    trackButton.setAttribute("aria-label", `Select ${track.title}`);
    const noteIcon = document.createElement("span");
    noteIcon.className = "music-track-icon";
    noteIcon.setAttribute("aria-hidden", "true");
    noteIcon.textContent = "♫";
    const trackTitle = document.createElement("span");
    trackTitle.textContent = track.title;
    trackButton.append(noteIcon, trackTitle);
    trackButton.addEventListener("click", () => {
      if (!audio.paused) audio.pause();
      selectedTrack = track;
      status.hidden = true;
      playButton.disabled = false;
      playButton.textContent = `Play ${track.title} ♡`;
      trackButtons.forEach((buttonElement, id) => {
        const isSelected = id === track.id;
        buttonElement.classList.toggle("is-selected", isSelected);
        buttonElement.setAttribute("aria-pressed", String(isSelected));
      });
    });
    trackList.append(trackButton);
    trackButtons.set(track.id, trackButton);
  });

  trackButtons.get(selectedTrack.id).classList.add("is-selected");
  trackButtons.get(selectedTrack.id).setAttribute("aria-pressed", "true");
  playButton.disabled = false;
  playButton.textContent = `Play ${selectedTrack.title} ♡`;

  async function playSelectedTrack() {
    if (!selectedTrack) return;
    if (!audio.src.endsWith(selectedTrack.file)) {
      audio.src = selectedTrack.file;
    }

    try {
      await audio.play();
      status.hidden = true;
      playButton.textContent = `Pause ${selectedTrack.title}`;
      playButton.setAttribute("aria-pressed", "true");
    } catch {
      status.textContent = `Couldn't play ${selectedTrack.title}. Check that ${selectedTrack.file} is a valid, browser-supported audio file.`;
      status.hidden = false;
      playButton.textContent = `Play ${selectedTrack.title} ♡`;
      playButton.setAttribute("aria-pressed", "false");
    }
  }

  button.addEventListener("click", () => {
    panel.hidden = !panel.hidden;
    button.setAttribute("aria-expanded", String(!panel.hidden));
  });

  playButton.addEventListener("click", async () => {
    if (!audio.paused) {
      audio.pause();
      return;
    }
    await playSelectedTrack();
  });

  audio.addEventListener("pause", () => {
    if (selectedTrack) playButton.textContent = `Play ${selectedTrack.title} ♡`;
    playButton.setAttribute("aria-pressed", "false");
  });
  audio.addEventListener("play", () => {
    playButton.textContent = `Pause ${selectedTrack.title}`;
    playButton.setAttribute("aria-pressed", "true");
  });
  audio.addEventListener("error", () => {
    if (!selectedTrack) return;
    status.textContent = `Couldn't play ${selectedTrack.title}. Check that ${selectedTrack.file} is a valid, browser-supported audio file.`;
    status.hidden = false;
    playButton.textContent = `Play ${selectedTrack.title} ♡`;
    playButton.setAttribute("aria-pressed", "false");
  });

  document.addEventListener("click", (event) => {
    if (!player.contains(event.target) && !panel.hidden) {
      panel.hidden = true;
      button.setAttribute("aria-expanded", "false");
    }
  });
  document.addEventListener("keydown", (event) => {
    if (event.key === "Escape" && !panel.hidden) {
      panel.hidden = true;
      button.setAttribute("aria-expanded", "false");
      button.focus();
    }
  });

  return playSelectedTrack;
}

setPersonalDetails();
setupOpeningArtwork();
renderGalleries();
renderTimeline();
setupNavigation();
const startMusic = setupMusicButton();
setupOpeningAndRestart(startMusic);
setupProgressIndicator();
setupRevealAnimations();
setupLetterObserver();
setupLightbox();
setupMemoryButton();
setupHeartInteraction();
setupSecretMessage();
