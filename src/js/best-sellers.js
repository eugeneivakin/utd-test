document.addEventListener('DOMContentLoaded', function () {
	const SWITCHERS_SELECTOR = '.best-sellers__switchers button[data-content-target]';
	const TABS_SELECTOR = '.best-sellers__tabs [data-content-id]';
	const ACTIVE_CLASS = 'active';

	const switcherButtons = Array.from(document.querySelectorAll(SWITCHERS_SELECTOR));
	const contentTabs = Array.from(document.querySelectorAll(TABS_SELECTOR));

	if (!switcherButtons.length || !contentTabs.length) return;

	function setActiveById(id) {
		switcherButtons.forEach(btn => {
			if (btn.dataset.contentTarget === id) btn.classList.add(ACTIVE_CLASS);
			else btn.classList.remove(ACTIVE_CLASS);
		});

		contentTabs.forEach(tab => {
			if (tab.dataset.contentId === id) tab.classList.add(ACTIVE_CLASS);
			else tab.classList.remove(ACTIVE_CLASS);
		});
	}

	// Initialize: activate first button that has data-content-target and matching tab
	const firstButton = switcherButtons.find(btn => typeof btn.dataset.contentTarget !== 'undefined');
	if (firstButton && firstButton.dataset.contentTarget) {
		setActiveById(firstButton.dataset.contentTarget);
	}

	// Add click handlers to switch active state
	switcherButtons.forEach(btn => {
		btn.addEventListener('click', function (e) {
			const id = btn.dataset.contentTarget;
			if (!id) return;
			setActiveById(id);
		});
	});
});

