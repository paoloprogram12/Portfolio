// ============================================================
//  Portfolio — Landing page interactions
// ============================================================

class LandingScene {
  constructor() {
    this.initPhoneInteraction();
    this.initDynamicIsland();
    this.initStatusBar();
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

    const trackView   = document.getElementById('trackDetailView');
    const trackBack   = document.getElementById('trackDetailBack');
    const trackName   = document.getElementById('trackDetailName');
    const trackMeta   = document.getElementById('trackDetailMeta');
    const trackBody   = document.getElementById('trackDetailBody');
    const trackLogo   = document.getElementById('trackDetailLogo') as HTMLImageElement | null;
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

    // Individual education entries open an in-phone "now playing" detail view.
    const tracks = Array.from(document.querySelectorAll<HTMLElement>('.pv-track[data-name]'));
    let currentTrackIndex = 0;
    let isPlaying = false;

    const playIconPath  = '<path d="M8 5v14l11-7z"/>';
    const pauseIconPath = '<path d="M6 5h4v14H6zm8 0h4v14h-4z"/>';

    const updatePlayIcon = () => {
      if (trackPlayIcon) trackPlayIcon.innerHTML = isPlaying ? pauseIconPath : playIconPath;
    };

    const loadTrack = (index: number) => {
      currentTrackIndex = ((index % tracks.length) + tracks.length) % tracks.length;
      const track = tracks[currentTrackIndex];
      const { name, status, logo } = track.dataset;

      if (trackName) trackName.textContent = name ?? '';
      if (trackMeta) trackMeta.textContent = status ?? '';
      if (trackLogo && logo) {
        trackLogo.src = logo;
        trackLogo.alt = name ? `${name} logo` : '';
      }
      const template = track.querySelector('template');
      if (trackBody && template) {
        trackBody.replaceChildren(template.content.cloneNode(true));
        trackBody.classList.remove('td-visible');
        trackBody.style.maxHeight = '0px';
      }

      isPlaying = false;
      updatePlayIcon();
      if (trackScroll) trackScroll.scrollTop = 0;
    };

    const startPlayback = () => {
      isPlaying = true;
      updatePlayIcon();
      if (trackBody) {
        // Set the final height instantly so the scroll container has the
        // right scrollable range before we scroll into it; the fade itself
        // is handled purely by the opacity transition below.
        trackBody.style.maxHeight = `${trackBody.scrollHeight}px`;
        trackBody.classList.add('td-visible');
      }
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
        if (trackBody) trackBody.style.maxHeight = '0px';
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

    tracks.forEach((track, index) => {
      track.addEventListener('click', () => {
        loadTrack(index);
        if (trackView) showView(trackView);
      });
    });

    trackPlayBtn?.addEventListener('click', () => {
      if (isPlaying) stopPlayback(); else startPlayback();
    });

    trackPrevBtn?.addEventListener('click', () => changeTrack(currentTrackIndex - 1));
    trackNextBtn?.addEventListener('click', () => changeTrack(currentTrackIndex + 1));

    trackBack?.addEventListener('click', () => {
      if (trackView) hideView(trackView);
    });

    // The Education playlist's own play button jumps straight into the first track, playing.
    eduPlayBtn?.addEventListener('click', () => {
      loadTrack(0);
      if (trackView) showView(trackView);
      requestAnimationFrame(() => startPlayback());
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
