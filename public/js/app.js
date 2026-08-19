"use strict";
(() => {
  // public/ts/app.ts
  var LandingScene = class {
    constructor() {
      this.initPhoneInteraction();
      this.initDynamicIsland();
      this.initStatusBar();
      this.initViewTransitions();
    }
    // ── PHONE TAP ───────────────────────────────────────────────
    initPhoneInteraction() {
    }
    // ── DYNAMIC ISLAND ──────────────────────────────────────────
    initDynamicIsland() {
      const island = document.querySelector(".dynamic-island");
      if (!island)
        return;
    }
    // ── VIEW TRANSITIONS ────────────────────────────────────────
    initViewTransitions() {
      const splash = document.querySelector(".splash");
      const player = document.getElementById("playerView");
      const ctaBtn = document.querySelector(".splash-cta");
      const backBtn = document.getElementById("playerBack");
      const eduCard = document.getElementById("openEducation");
      const eduView = document.getElementById("educationView");
      const eduBack = document.getElementById("educationBack");
      const trackView = document.getElementById("trackDetailView");
      const trackBack = document.getElementById("trackDetailBack");
      const trackName = document.getElementById("trackDetailName");
      const trackMeta = document.getElementById("trackDetailMeta");
      const trackDesc = document.getElementById("trackDetailDesc");
      const trackLogo = document.getElementById("trackDetailLogo");
      const showView = (el) => el.classList.add("active");
      const hideView = (el) => el.classList.remove("active");
      ctaBtn?.addEventListener("click", () => {
        if (!splash || !player)
          return;
        splash.style.transition = "opacity 0.25s ease";
        splash.style.opacity = "0";
        splash.style.pointerEvents = "none";
        setTimeout(() => showView(player), 200);
      });
      backBtn?.addEventListener("click", () => {
        if (!splash || !player)
          return;
        hideView(player);
        setTimeout(() => {
          splash.style.opacity = "1";
          splash.style.pointerEvents = "all";
        }, 250);
      });
      eduCard?.addEventListener("click", () => {
        if (eduView)
          showView(eduView);
      });
      eduBack?.addEventListener("click", () => {
        if (eduView)
          hideView(eduView);
      });
      document.querySelectorAll(".pv-track[data-name]").forEach((track) => {
        track.addEventListener("click", () => {
          const { name, degree, dates, desc, logo } = track.dataset;
          if (trackName)
            trackName.textContent = name ?? "";
          if (trackMeta)
            trackMeta.textContent = [degree, dates].filter(Boolean).join(" \xB7 ");
          if (trackDesc)
            trackDesc.textContent = desc ?? "";
          if (trackLogo && logo) {
            trackLogo.src = logo;
            trackLogo.alt = name ? `${name} logo` : "";
          }
          if (trackView)
            showView(trackView);
        });
      });
      trackBack?.addEventListener("click", () => {
        if (trackView)
          hideView(trackView);
      });
    }
    // ── STATUS BAR ──────────────────────────────────────────────
    initStatusBar() {
      const timeEl = document.querySelector(".status-time");
      const batteryEl = document.querySelector(".status-battery-pct");
      const updateTime = () => {
        if (!timeEl)
          return;
        const now = /* @__PURE__ */ new Date();
        const h = now.getHours();
        const m = now.getMinutes().toString().padStart(2, "0");
        timeEl.textContent = `${h}:${m}`;
      };
      updateTime();
      setInterval(updateTime, 1e4);
      if (batteryEl && "getBattery" in navigator) {
        navigator.getBattery().then((battery) => {
          const update = () => {
            batteryEl.textContent = `${Math.round(battery.level * 100)}%`;
          };
          update();
          battery.addEventListener("levelchange", update);
        });
      }
    }
  };
  window.addEventListener("DOMContentLoaded", () => {
    new LandingScene();
  });
})();
//# sourceMappingURL=app.js.map
