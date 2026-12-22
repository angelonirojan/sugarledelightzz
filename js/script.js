/* ==========================================================================
   Sugar Le Delightzz — site script (vanilla JS, no tracking)
   ========================================================================== */

var WHATSAPP_NUMBER = '919843906979';

document.addEventListener('DOMContentLoaded', function () {
	initWhatsAppLinks();
	initMobileMenu();
	initHeaderBorder();
	initLightbox();

	var year = document.getElementById('year');
	if (year) year.textContent = new Date().getFullYear();
});

/* Pre-fill the WhatsApp message for every link with a data-wa attribute */
function initWhatsAppLinks() {
	document.querySelectorAll('[data-wa]').forEach(function (link) {
		link.href = 'https://wa.me/' + WHATSAPP_NUMBER + '?text=' + encodeURIComponent(link.dataset.wa);
	});
}

/* Mobile navigation */
function initMobileMenu() {
	var toggle = document.getElementById('nav-toggle');
	var nav = document.getElementById('primary-nav');
	if (!toggle || !nav) return;

	function setOpen(open) {
		nav.classList.toggle('is-open', open);
		toggle.setAttribute('aria-expanded', open ? 'true' : 'false');
	}

	toggle.addEventListener('click', function () {
		setOpen(!nav.classList.contains('is-open'));
	});

	nav.querySelectorAll('a').forEach(function (link) {
		link.addEventListener('click', function () { setOpen(false); });
	});

	document.addEventListener('keydown', function (e) {
		if (e.key === 'Escape' && nav.classList.contains('is-open')) {
			setOpen(false);
			toggle.focus();
		}
	});

	window.addEventListener('resize', function () {
		if (window.innerWidth > 1080) setOpen(false);
	});
}

/* Thin border under the sticky header once the page scrolls */
function initHeaderBorder() {
	var header = document.getElementById('site-header');
	if (!header) return;

	function update() {
		header.classList.toggle('is-scrolled', window.scrollY > 8);
	}
	update();
	window.addEventListener('scroll', update, { passive: true });
}

/* Image viewer for the gallery and the printed price lists */
function initLightbox() {
	var dialog = document.getElementById('lightbox');
	if (!dialog || typeof dialog.showModal !== 'function') return;

	var image = document.getElementById('lightbox-image');
	var caption = document.getElementById('lightbox-caption');
	var closeBtn = document.getElementById('lightbox-close');

	document.querySelectorAll('[data-lightbox]').forEach(function (trigger) {
		trigger.addEventListener('click', function () {
			var thumb = trigger.querySelector('img');
			image.src = trigger.dataset.lightbox;
			image.alt = thumb ? thumb.alt : (trigger.dataset.caption || '');
			caption.textContent = trigger.dataset.caption || '';
			dialog.showModal();
		});
	});

	closeBtn.addEventListener('click', function () { dialog.close(); });

	// Click on the dark backdrop (outside the image) closes it
	dialog.addEventListener('click', function (e) {
		if (e.target === dialog) dialog.close();
	});

	dialog.addEventListener('close', function () {
		image.removeAttribute('src');
	});
}
