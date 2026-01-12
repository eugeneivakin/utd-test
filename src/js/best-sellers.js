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
      document.body.classList.add("scroll-locked");
    });
  });

  // Close handlers: button[data-popup-close] or clicking overlay element
  const POPUP_CLOSE_SELECTOR = "[data-popup-close]";

  const popupCloseButtons = Array.from(document.querySelectorAll(POPUP_CLOSE_SELECTOR));

  popupCloseButtons.forEach((btn) => {
    btn.addEventListener("click", function (e) {
      // data-popup-close can target a specific popup by key, or be absent and close the nearest popup
      const key = btn.dataset.popupClose;
      if (key) {
        const target = document.querySelector(`div[data-popup="${key}"]`);
        if (target) target.classList.remove(ACTIVE_CLASS);
        document.body.classList.remove("scroll-locked");
      } else {
        const parent = btn.closest("div[data-popup]");
        if (parent) parent.classList.remove(ACTIVE_CLASS);
        document.body.classList.remove("scroll-locked");
      }
    });
  });
}

function addToCart() {
  const SELECTOR = "[data-add-to-cart]";
  const buttons = Array.from(document.querySelectorAll(SELECTOR));
  if (!buttons.length) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", async function (e) {
      e.preventDefault();

      const variantId = btn.dataset.variantId;
      if (!variantId) return;

      try {
        const res = await fetch("/cart/add.js", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ items: [{ id: Number(variantId), quantity: 1 }] }),
        });

        const data = await res.json().catch(() => null);
        console.log("addToCart response", data);
      } catch (err) {
        console.error("addToCart error", err);
      }
    });
  });
}

document.addEventListener("DOMContentLoaded", function () {
  contentSwitcher();
  popup();
  addToCart();
});
