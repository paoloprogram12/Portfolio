// ============================================================
//  Portfolio — Landing page interactions
// ============================================================

class LandingScene {
  constructor() {
    this.initPhoneInteraction();
    this.initDynamicIsland();
    this.initStatusBar();
    this.initIntro();
    this.initLamp();
    this.initDepth();
    this.initTrackCounts();
    this.initProjectSort();
    this.initCopyButtons();
    this.initResumePicker();
    this.initViewTransitions();
  }

  // ── PHONE TAP ───────────────────────────────────────────────
  private initPhoneInteraction(): void {}

  // ── DYNAMIC ISLAND ──────────────────────────────────────────
  private initDynamicIsland(): void {
    const island = document.querySelector<HTMLElement>('.dynamic-island');
    if (!island) return;
  }

  // ── VIEW TRANSITIONS ────────────────────────────────────────
  private initViewTransitions(): void {
    const splash  = document.querySelector<HTMLElement>('.splash');
    const player  = document.getElementById('playerView');
    const ctaBtn  = document.querySelector<HTMLElement>('.splash-cta');
    const backBtn = document.getElementById('playerBack');
    const eduCard = document.getElementById('openEducation');
    const eduView = document.getElementById('educationView');
    const eduBack = document.getElementById('educationBack');
    const eduPlayBtn = document.getElementById('eduPlayBtn');

    const connectCard = document.getElementById('openConnect');
    const connectView = document.getElementById('connectView');
    const connectBack = document.getElementById('connectBack');
    const connectPlayBtn = document.getElementById('connectPlayBtn');

    const interestsCard = document.getElementById('openInterests');
    const interestsView = document.getElementById('interestsView');
    const interestsBack = document.getElementById('interestsBack');
    const interestsPlayBtn = document.getElementById('interestsPlayBtn');

    const skillsCard = document.getElementById('openSkills');
    const skillsView = document.getElementById('skillsView');
    const skillsBack = document.getElementById('skillsBack');
    const skillsPlayBtn = document.getElementById('skillsPlayBtn');

    const contributionsCard = document.getElementById('openContributions');
    const contributionsView = document.getElementById('contributionsView');
    const contributionsBack = document.getElementById('contributionsBack');
    const contributionsPlayBtn = document.getElementById('contributionsPlayBtn');

    const workExperienceCard = document.getElementById('openWorkExperience');
    const workExperienceView = document.getElementById('workExperienceView');
    const workExperienceBack = document.getElementById('workExperienceBack');
    const workExperiencePlayBtn = document.getElementById('workExperiencePlayBtn');

    const aboutMeCard = document.getElementById('openAboutMe');
    const aboutMeView = document.getElementById('aboutMeView');
    const aboutMeBack = document.getElementById('aboutMeBack');
    const aboutMePlayBtn = document.getElementById('aboutMePlayBtn');

    const projectsCard = document.getElementById('openProjects');
    const projectsView = document.getElementById('projectsView');
    const projectsBack = document.getElementById('projectsBack');
    const projectsPlayBtn = document.getElementById('projectsPlayBtn');

    const trackView   = document.getElementById('trackDetailView');
    const trackBack   = document.getElementById('trackDetailBack');
    const trackTopbarTitle = document.getElementById('trackDetailTopbarTitle');
    const trackName   = document.getElementById('trackDetailName');
    const trackMeta   = document.getElementById('trackDetailMeta');
    const trackBody   = document.getElementById('trackDetailBody');
    const trackCover  = document.getElementById('trackDetailCover');
    const trackScroll = document.getElementById('trackDetailScroll');
    const trackHero   = document.getElementById('trackDetailHero');
    const trackPlayBtn  = document.getElementById('trackPlayBtn');
    const trackPlayIcon = document.getElementById('trackPlayIcon');
    const trackPrevBtn  = document.getElementById('trackPrevBtn');
    const trackNextBtn  = document.getElementById('trackNextBtn');
    const trackContent  = document.getElementById('trackDetailContent');

    const showView = (el: HTMLElement) => el.classList.add('active');
    const hideView = (el: HTMLElement) => el.classList.remove('active');

    ctaBtn?.addEventListener('click', () => {
      if (!splash || !player) return;
      splash.style.transition = 'opacity 0.25s ease';
      splash.style.opacity = '0';
      splash.style.pointerEvents = 'none';
      setTimeout(() => showView(player), 200);
    });

    backBtn?.addEventListener('click', () => {
      if (!splash || !player) return;
      hideView(player);
      setTimeout(() => {
        splash.style.opacity = '1';
        splash.style.pointerEvents = 'all';
      }, 250);
    });

    eduCard?.addEventListener('click', () => {
      if (eduView) showView(eduView);
    });

    eduBack?.addEventListener('click', () => {
      if (eduView) hideView(eduView);
    });

    connectCard?.addEventListener('click', () => {
      if (connectView) showView(connectView);
    });

    connectBack?.addEventListener('click', () => {
      if (connectView) hideView(connectView);
    });

    interestsCard?.addEventListener('click', () => {
      if (interestsView) showView(interestsView);
    });

    interestsBack?.addEventListener('click', () => {
      if (interestsView) hideView(interestsView);
    });

    skillsCard?.addEventListener('click', () => {
      if (skillsView) showView(skillsView);
    });

    skillsBack?.addEventListener('click', () => {
      if (skillsView) hideView(skillsView);
    });

    contributionsCard?.addEventListener('click', () => {
      if (contributionsView) showView(contributionsView);
    });

    contributionsBack?.addEventListener('click', () => {
      if (contributionsView) hideView(contributionsView);
    });

    workExperienceCard?.addEventListener('click', () => {
      if (workExperienceView) showView(workExperienceView);
    });

    workExperienceBack?.addEventListener('click', () => {
      if (workExperienceView) hideView(workExperienceView);
    });

    aboutMeCard?.addEventListener('click', () => {
      if (aboutMeView) showView(aboutMeView);
    });

    aboutMeBack?.addEventListener('click', () => {
      if (aboutMeView) hideView(aboutMeView);
    });

    projectsCard?.addEventListener('click', () => {
      if (projectsView) showView(projectsView);
    });

    projectsBack?.addEventListener('click', () => {
      if (projectsView) hideView(projectsView);
    });

    // Each playlist's own tracks (education, connect, ...) open a shared
    // in-phone "now playing" detail view. Next/prev cycle within whichever
    // playlist the current track came from.
    let currentTracks: HTMLElement[] = [];
    let currentTrackIndex = 0;
    let isPlaying = false;
    let roomEffect = '';

    const tracksIn = (container: Element) =>
      Array.from(container.querySelectorAll<HTMLElement>(':scope > .pv-track[data-name]'));

    const playIconPath  = '<path d="M8 5v14l11-7z"/>';
    const pauseIconPath = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';

    // ── ROOM COLOR ──
    // The room's light takes on the open track's color (data-room), and a few
    // tracks add an effect (data-room-effect). No track or no color: back to blue.
    const scene = document.getElementById('scene');

    const updateRoomPulse = () => {
      scene?.classList.toggle('room-pulse', isPlaying && roomEffect === 'pulse');
    };

    const setRoom = (track: HTMLElement | null) => {
      const color = track?.dataset.room;
      roomEffect = track?.dataset.roomEffect ?? '';
      if (!scene) return;
      if (color) scene.style.setProperty('--room', color);
      scene.classList.toggle('room-lit', Boolean(color));
      scene.classList.toggle('room-dusky', roomEffect === 'dusk');
      updateRoomPulse();
      if (roomEffect === 'flicker' && !window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
        scene.classList.add('lamp-flicker');
      }
    };

    const updatePlayIcon = () => {
      if (trackPlayIcon) trackPlayIcon.innerHTML = isPlaying ? pauseIconPath : playIconPath;
      trackPlayBtn?.setAttribute('aria-label', isPlaying ? 'Pause' : 'Play');
      updateRoomPulse();
    };

    const showDetails = () => {
      isPlaying = true;
      updatePlayIcon();
      if (trackBody) {
        trackBody.style.maxHeight = 'none';
        trackBody.classList.add('td-visible');
      }
    };

    const loadTrack = (index: number) => {
      currentTrackIndex = ((index % currentTracks.length) + currentTracks.length) % currentTracks.length;
      const track = currentTracks[currentTrackIndex];
      const { name, status } = track.dataset;
      setRoom(track);

      if (trackName) trackName.textContent = name ?? '';
      if (trackMeta) trackMeta.textContent = status ?? '';

      // Mirror whatever's in the track's small thumbnail (raster logo, or
      // an icon on a gradient) into the big hero cover.
      const sourceImg = track.querySelector<HTMLElement>('.pv-track-img');
      if (trackCover && sourceImg) {
        trackCover.style.cssText = sourceImg.style.cssText;
        trackCover.innerHTML = sourceImg.innerHTML;
      }

      const template = track.querySelector('template');
      if (trackBody && template) {
        trackBody.replaceChildren(template.content.cloneNode(true));
      }

      // Tracks "play" as soon as they open, so the details are there without
      // an extra click. The cover stays in view; scroll down to read on.
      showDetails();
      if (trackScroll) trackScroll.scrollTop = 0;
    };

    const openPlaylist = (container: Element | null, index: number) => {
      if (!container) return;
      currentTracks = tracksIn(container);
      if (trackTopbarTitle) {
        const label = container.closest('.playlist-view')?.querySelector('.pv-title')?.textContent;
        trackTopbarTitle.textContent = label ?? '';
      }
      loadTrack(index);
      if (trackView) showView(trackView);
    };

    const startPlayback = () => {
      // Show the details first so the scroll container has its full height
      // before we scroll into it.
      showDetails();
      if (trackScroll && trackHero) {
        trackScroll.scrollTo({ top: trackHero.offsetHeight, behavior: 'smooth' });
      }
    };

    const stopPlayback = () => {
      isPlaying = false;
      updatePlayIcon();
      trackBody?.classList.remove('td-visible');
      trackScroll?.scrollTo({ top: 0, behavior: 'smooth' });
      window.setTimeout(() => {
        // Skip if another track started (or play was pressed) during the fade.
        if (trackBody && !isPlaying) trackBody.style.maxHeight = '0px';
      }, 350);
    };

    const changeTrack = (index: number) => {
      if (!trackContent) { loadTrack(index); return; }
      trackContent.classList.add('td-transitioning');
      window.setTimeout(() => {
        loadTrack(index);
        trackContent.classList.remove('td-transitioning');
      }, 220);
    };

    document.querySelectorAll<HTMLElement>('.pv-tracks').forEach((container) => {
      tracksIn(container).forEach((track) => {
        // Looked up on click, since sorting can change the order.
        track.addEventListener('click', () => openPlaylist(container, tracksIn(container).indexOf(track)));
      });
    });

    trackPlayBtn?.addEventListener('click', () => {
      if (isPlaying) stopPlayback(); else startPlayback();
    });

    trackPrevBtn?.addEventListener('click', () => changeTrack(currentTrackIndex - 1));
    trackNextBtn?.addEventListener('click', () => changeTrack(currentTrackIndex + 1));

    trackBack?.addEventListener('click', () => {
      if (trackView) hideView(trackView);
      setRoom(null);
    });

    // Each playlist's own play button jumps straight into its first track, playing.
    const eduTracksEl = eduView?.querySelector('.pv-tracks') ?? null;
    eduPlayBtn?.addEventListener('click', () => {
      openPlaylist(eduTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });

    const connectTracksEl = connectView?.querySelector('.pv-tracks') ?? null;
    connectPlayBtn?.addEventListener('click', () => {
      openPlaylist(connectTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });

    const interestsTracksEl = interestsView?.querySelector('.pv-tracks') ?? null;
    interestsPlayBtn?.addEventListener('click', () => {
      openPlaylist(interestsTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });

    const skillsTracksEl = skillsView?.querySelector('.pv-tracks') ?? null;
    skillsPlayBtn?.addEventListener('click', () => {
      openPlaylist(skillsTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });

    const contributionsTracksEl = contributionsView?.querySelector('.pv-tracks') ?? null;
    contributionsPlayBtn?.addEventListener('click', () => {
      openPlaylist(contributionsTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });

    const workExperienceTracksEl = workExperienceView?.querySelector('.pv-tracks') ?? null;
    workExperiencePlayBtn?.addEventListener('click', () => {
      openPlaylist(workExperienceTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });

    const aboutMeTracksEl = aboutMeView?.querySelector('.pv-tracks') ?? null;
    aboutMePlayBtn?.addEventListener('click', () => {
      openPlaylist(aboutMeTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });

    const projectsTracksEl = projectsView?.querySelector('.pv-tracks') ?? null;
    projectsPlayBtn?.addEventListener('click', () => {
      openPlaylist(projectsTracksEl, 0);
      requestAnimationFrame(() => startPlayback());
    });
  }

  // ── ENTRANCE ANIMATION ──────────────────────────────────────
  // The animation itself is CSS, switched on by .intro on <html>. Removing the
  // class jumps straight to the finished room, so that is also how skipping works.
  private initIntro(): void {
    const root = document.documentElement;
    if (!root.classList.contains('intro')) return;

    const finish = () => {
      root.classList.remove('intro');
      window.removeEventListener('pointerdown', finish);
      window.removeEventListener('keydown', finish);
      window.removeEventListener('wheel', finish);
    };

    window.addEventListener('pointerdown', finish);
    window.addEventListener('keydown', finish);
    window.addEventListener('wheel', finish, { passive: true });

    // The phone is the last thing to move.
    document.getElementById('phoneStage')?.addEventListener('animationend', (event) => {
      if (event.animationName === 'introPhone') finish();
    });
  }

  // ── CLICKABLE LAMP ──────────────────────────────────────────
  private initLamp(): void {
    const button = document.getElementById('lampButton');
    const scene = document.getElementById('scene');
    if (!button || !scene) return;

    // Clicks during a flicker are ignored, so it can't be made to strobe.
    const flicker = () => scene.classList.add('lamp-flicker');

    button.addEventListener('click', flicker);
    button.addEventListener('keydown', (event) => {
      if (event.key !== 'Enter' && event.key !== ' ') return;
      event.preventDefault();
      flicker();
    });

    scene.addEventListener('animationend', (event) => {
      if (event.animationName === 'lampFlicker' || event.animationName === 'lampDim') {
        scene.classList.remove('lamp-flicker');
      }
    });
  }

  // ── MOUSE DEPTH ─────────────────────────────────────────────
  // Things shift a little as the mouse moves. Near things (phone, lamp) go
  // against the mouse and the far city goes with it, while the walls stay put.
  // Off on touch screens, phones and reduced motion.
  private initDepth(): void {
    const scene = document.getElementById('scene');
    const phone = document.querySelector<HTMLElement>('.phone');
    const city = document.querySelector<SVGElement>('.depth-city');
    const lamp = document.querySelectorAll<SVGElement>('.depth-lamp');
    if (!scene || !phone || !city) return;

    const allowed = window.matchMedia(
      '(min-width: 601px) and (hover: hover) and (pointer: fine) and (prefers-reduced-motion: no-preference)'
    );

    // Furthest each layer moves from its resting place: [sideways, up/down]
    const CITY = [7, 3];
    const LAMP = [-5, -2];
    const PHONE = [-6, -3];
    const EASE_MS = 140;

    // Mouse position from the middle of the window, -1 to 1
    let targetX = 0;
    let targetY = 0;
    let x = 0;
    let y = 0;
    let frame = 0;
    let lastTime = 0;

    const draw = () => {
      const move = ([dx, dy]: number[]) => `translate(${(x * dx).toFixed(2)} ${(y * dy).toFixed(2)})`;
      city.setAttribute('transform', move(CITY));
      lamp.forEach((part) => part.setAttribute('transform', move(LAMP)));

      // Whole screen pixels only, so the text stays sharp
      const ratio = window.devicePixelRatio || 1;
      const snap = (value: number) => Math.round(value * ratio) / ratio;
      phone.style.transform = `translate(${snap(x * PHONE[0])}px, ${snap(y * PHONE[1])}px)`;
    };

    const step = (time: number) => {
      const elapsed = lastTime ? Math.min(time - lastTime, 50) : 16;
      lastTime = time;
      const amount = 1 - Math.exp(-elapsed / EASE_MS);
      x += (targetX - x) * amount;
      y += (targetY - y) * amount;

      const settled = Math.abs(targetX - x) < 0.002 && Math.abs(targetY - y) < 0.002;
      if (settled) {
        x = targetX;
        y = targetY;
      }
      draw();
      frame = settled ? 0 : requestAnimationFrame(step);
    };

    const aim = (nextX: number, nextY: number) => {
      targetX = nextX;
      targetY = nextY;
      if (frame) return;
      lastTime = 0;
      frame = requestAnimationFrame(step);
    };

    window.addEventListener('pointermove', (event) => {
      if (!allowed.matches || event.pointerType !== 'mouse') return;
      aim((event.clientX / window.innerWidth) * 2 - 1, (event.clientY / window.innerHeight) * 2 - 1);
    }, { passive: true });

    // Drift back to the middle when the mouse leaves the page
    document.documentElement.addEventListener('mouseleave', () => {
      if (allowed.matches) aim(0, 0);
    });

    const update = () => {
      scene.classList.toggle('has-depth', allowed.matches);
      if (allowed.matches) return;
      cancelAnimationFrame(frame);
      frame = targetX = targetY = x = y = 0;
      city.removeAttribute('transform');
      lamp.forEach((part) => part.removeAttribute('transform'));
      phone.style.transform = '';
    };
    allowed.addEventListener('change', update);
    update();
  }

  // ── TRACK COUNTS ────────────────────────────────────────────
  // Count each section's tracks and show the same number on its library tile
  // and on its own page, so the two can't drift apart when tracks are added.
  // Tiles and pages are paired by id: #openProjects -> #projectsView.
  private initTrackCounts(): void {
    document.querySelectorAll<HTMLElement>('.playlist-item[id^="open"]').forEach((tile) => {
      const section = tile.id.slice('open'.length);
      const view = document.getElementById(`${section.charAt(0).toLowerCase()}${section.slice(1)}View`);
      if (!view) return;

      const count = view.querySelectorAll('.pv-tracks > .pv-track[data-name]').length;
      const label = `${count} ${count === 1 ? 'track' : 'tracks'}`;

      const tileCount = tile.querySelector('.playlist-count');
      const viewCount = view.querySelector('.pv-subtitle');
      if (tileCount) tileCount.textContent = label;
      if (viewCount) viewCount.textContent = label;
    });
  }

  // ── PROJECT SORT ────────────────────────────────────────────
  // Reorders the tracks on the page itself, so track numbers, the play button
  // and next/previous all follow the chosen order.
  private initProjectSort(): void {
    const button = document.getElementById('projectsSortBtn');
    const label = document.getElementById('projectsSortLabel');
    const list = document.querySelector<HTMLElement>('#projectsView .pv-tracks');
    if (!button || !label || !list) return;

    const byRelevance = Array.from(list.querySelectorAll<HTMLElement>(':scope > .pv-track'));
    const date = (track: HTMLElement) => track.dataset.date ?? '';
    const orders = [
      { name: 'Relevance', tracks: byRelevance },
      { name: 'Latest', tracks: [...byRelevance].sort((a, b) => date(b).localeCompare(date(a))) },
      { name: 'Earliest', tracks: [...byRelevance].sort((a, b) => date(a).localeCompare(date(b))) },
    ];
    let current = 0;

    const describe = () => {
      const next = orders[(current + 1) % orders.length].name;
      label.textContent = orders[current].name;
      button.setAttribute('aria-label', `Sorted by ${orders[current].name}. Switch to ${next}`);
    };

    button.addEventListener('click', () => {
      const before = new Map(byRelevance.map((track) => [track, track.getBoundingClientRect().top]));
      current = (current + 1) % orders.length;
      describe();

      orders[current].tracks.forEach((track, index) => {
        list.append(track);
        const number = track.querySelector('.pv-track-num');
        if (number) number.textContent = String(index + 1);
      });
      list.parentElement?.scrollTo({ top: 0 });

      // Slide each track from where it was to its new place.
      if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
      byRelevance.forEach((track) => {
        const moved = (before.get(track) ?? 0) - track.getBoundingClientRect().top;
        if (moved) {
          track.animate(
            [{ transform: `translateY(${moved}px)` }, { transform: 'none' }],
            { duration: 320, easing: 'cubic-bezier(0.2, 0.8, 0.2, 1)' },
          );
        }
      });
    });

    describe();
  }

  // ── COPY BUTTONS ────────────────────────────────────────────
  // Track details are cloned in each time a track opens, so listen on the
  // document instead of on each button. Copies whatever is in data-copy.
  private initCopyButtons(): void {
    document.addEventListener('click', async (event) => {
      const button = (event.target as Element).closest<HTMLButtonElement>('[data-copy]');
      if (!button || button.disabled) return;

      const label = button.textContent;
      try {
        await navigator.clipboard.writeText(button.dataset.copy ?? '');
        button.textContent = 'Copied';
      } catch {
        button.textContent = "Couldn't copy";
      }

      button.disabled = true;
      window.setTimeout(() => {
        button.textContent = label;
        button.disabled = false;
      }, 2000);
    });
  }

  // ── RESUME PICKER ───────────────────────────────────────────
  private initResumePicker(): void {
    const picker = document.getElementById('resumePicker');
    const button = document.getElementById('resumeButton');
    const menu = document.getElementById('resumeMenu');
    if (!picker || !button || !menu) return;

    const setOpen = (open: boolean) => {
      menu.hidden = !open;
      button.setAttribute('aria-expanded', String(open));
    };

    button.addEventListener('click', () => setOpen(menu.hidden));

    // Close after choosing, on a click anywhere else, or with Escape.
    menu.addEventListener('click', (event) => {
      if ((event.target as Element).closest('a')) setOpen(false);
    });
    document.addEventListener('click', (event) => {
      if (!picker.contains(event.target as Node)) setOpen(false);
    });
    document.addEventListener('keydown', (event) => {
      if (event.key !== 'Escape' || menu.hidden) return;
      setOpen(false);
      button.focus();
    });
  }

  // ── STATUS BAR ──────────────────────────────────────────────
  private initStatusBar(): void {
    const timeEl = document.querySelector<HTMLElement>('.status-time');
    const batteryEl = document.querySelector<HTMLElement>('.status-battery-pct');

    const updateTime = () => {
      if (!timeEl) return;
      const now  = new Date();
      const h    = now.getHours();
      const m    = now.getMinutes().toString().padStart(2, '0');
      timeEl.textContent = `${h}:${m}`;
    };

    updateTime();
    setInterval(updateTime, 10000);

    if (batteryEl && 'getBattery' in navigator) {
      (navigator as any).getBattery().then((battery: any) => {
        const update = () => {
          batteryEl.textContent = `${Math.round(battery.level * 100)}%`;
        };
        update();
        battery.addEventListener('levelchange', update);
      });
    }
  }
}

window.addEventListener('DOMContentLoaded', () => { new LandingScene(); });
