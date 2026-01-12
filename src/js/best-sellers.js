function contentSwitcher() {
  const SWITCHERS_SELECTOR = ".best-sellers__switchers button[data-content-target]";
  const TABS_SELECTOR = ".best-sellers__tabs [data-content-id]";
  const ACTIVE_CLASS = "active";

  const switcherButtons = Array.from(document.querySelectorAll(SWITCHERS_SELECTOR));
  const contentTabs = Array.from(document.querySelectorAll(TABS_SELECTOR));

  if (!switcherButtons.length || !contentTabs.length) return;

  function setActiveById(id) {
    switcherButtons.forEach((btn) => {
      if (btn.dataset.contentTarget === id) btn.classList.add(ACTIVE_CLASS);
      else btn.classList.remove(ACTIVE_CLASS);
    });

    contentTabs.forEach((tab) => {
      if (tab.dataset.contentId === id) tab.classList.add(ACTIVE_CLASS);
      else tab.classList.remove(ACTIVE_CLASS);
    });
  }

  // Initialize: activate first button that has data-content-target and matching tab
  const firstButton = switcherButtons.find((btn) => typeof btn.dataset.contentTarget !== "undefined");
  if (firstButton && firstButton.dataset.contentTarget) {
    setActiveById(firstButton.dataset.contentTarget);
  }

  // Add click handlers to switch active state
  switcherButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const id = btn.dataset.contentTarget;
      if (!id) return;
      setActiveById(id);
    });
  });
}

function popup() {
  // Popup handlers: buttons with data-popup should open corresponding div[data-popup="<value>"]
  const POPUP_BTN_SELECTOR = "button[data-popup]";
  const popupButtons = Array.from(document.querySelectorAll(POPUP_BTN_SELECTOR));
  const popupDivs = Array.from(document.querySelectorAll("div[data-popup]"));
  const ACTIVE_CLASS = "active";

  function closeAllPopups() {
    popupDivs.forEach((d) => d.classList.remove(ACTIVE_CLASS));
  }

  popupButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      const key = btn.dataset.popup;
      if (!key) return;
      const target = document.querySelector(`div[data-popup="${key}"]`);
      if (!target) return;

      // close others and open target
      closeAllPopups();
      target.classList.add(ACTIVE_CLASS);
    });
  });

  // Close handlers: button[data-popup-close] or clicking overlay element
  const POPUP_CLOSE_SELECTOR = "button[data-popup-close]";
  const OVERLAY_SELECTOR = ".best-sellers__popup-overlay";

  const popupCloseButtons = Array.from(document.querySelectorAll(POPUP_CLOSE_SELECTOR));
  const overlays = Array.from(document.querySelectorAll(OVERLAY_SELECTOR));

  popupCloseButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      // data-popup-close can target a specific popup by key, or be absent and close the nearest popup
      const key = btn.dataset.popupClose;
      if (key) {
        const target = document.querySelector(`div[data-popup="${key}"]`);
        if (target) target.classList.remove(ACTIVE_CLASS);
      } else {
        const parent = btn.closest("div[data-popup]");
        if (parent) parent.classList.remove(ACTIVE_CLASS);
      }
    });
  });

  overlays.forEach((ov) => {
    ov.addEventListener("click", function (e) {
      // Prefer closing the nearest popup wrapper
      const parent = ov.closest("div[data-popup]");
      if (parent) parent.classList.remove(ACTIVE_CLASS);
      else closeAllPopups();
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  contentSwitcher();
  popup();
});
