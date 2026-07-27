import "./header.js";
import "./select.js";
import "./searchtop.js";
import "./main.js";
/* empty css           */
//#region src/components/pages/search/search.js
var CARDS_PER_PAGE = 12;
var MAX_VISIBLE_PAGES = 5;
document.addEventListener("DOMContentLoaded", () => {
	const container = document.querySelector("[data-fls-pagination]");
	const cards = document.querySelectorAll(".body-properties__item");
	if (!container || cards.length === 0) return;
	const totalPages = Math.ceil(cards.length / CARDS_PER_PAGE);
	if (totalPages <= 1) return;
	let currentPage = 1;
	function render() {
		cards.forEach((card, i) => {
			const page = Math.floor(i / CARDS_PER_PAGE) + 1;
			card.style.display = page === currentPage ? "" : "none";
		});
		container.innerHTML = "";
		const prevBtn = document.createElement("button");
		prevBtn.className = "pagination__arrow";
		prevBtn.innerHTML = "←";
		prevBtn.disabled = currentPage === 1;
		prevBtn.addEventListener("click", () => {
			if (currentPage > 1) {
				currentPage--;
				render();
			}
		});
		container.appendChild(prevBtn);
		buildPageNumbers(currentPage, totalPages, MAX_VISIBLE_PAGES).forEach((p) => {
			if (p === "...") {
				const dots = document.createElement("span");
				dots.className = "pagination__dots";
				dots.textContent = "...";
				container.appendChild(dots);
			} else {
				const btn = document.createElement("button");
				btn.className = "pagination__btn" + (p === currentPage ? " --active" : "");
				btn.textContent = p;
				btn.addEventListener("click", () => {
					if (p !== currentPage) {
						currentPage = p;
						render();
						window.scrollTo({
							top: 0,
							behavior: "smooth"
						});
					}
				});
				container.appendChild(btn);
			}
		});
		const nextBtn = document.createElement("button");
		nextBtn.className = "pagination__arrow";
		nextBtn.innerHTML = "→";
		nextBtn.disabled = currentPage === totalPages;
		nextBtn.addEventListener("click", () => {
			if (currentPage < totalPages) {
				currentPage++;
				render();
			}
		});
		container.appendChild(nextBtn);
	}
	render();
});
function buildPageNumbers(current, total, maxVisible) {
	if (total <= maxVisible + 2) return Array.from({ length: total }, (_, i) => i + 1);
	const pages = [];
	const left = Math.max(2, current - Math.floor(maxVisible / 2));
	const right = Math.min(total - 1, left + maxVisible - 1);
	pages.push(1);
	if (left > 2) pages.push("...");
	for (let i = left; i <= right; i++) pages.push(i);
	if (right < total - 1) pages.push("...");
	pages.push(total);
	return pages;
}
//#endregion
//#region src/components/custom/searchfilter/searchfilter.js
document.addEventListener("click", (e) => {
	const target = e.target;
	const chip = target.closest(".searchfilter__chip");
	if (chip) {
		const group = chip.closest("[data-searchfilter]");
		if (group) {
			group.querySelectorAll(".searchfilter__chip").forEach((c) => c.classList.remove("--active"));
			chip.classList.add("--active");
		}
	}
	if (target.closest("[data-searchfilter-clear]")) {
		const popup = target.closest("[data-fls-popup]");
		if (popup) {
			popup.querySelectorAll("[data-searchfilter]").forEach((group) => {
				const chips = group.querySelectorAll(".searchfilter__chip");
				chips.forEach((c) => c.classList.remove("--active"));
				if (chips[0]) chips[0].classList.add("--active");
			});
			const slider = popup.querySelector(".searchfilter__slider");
			if (slider) {
				slider.value = 5e4;
				updatePrice(slider, popup);
			}
		}
	}
	if (target.closest("[data-searchfilter-save]")) {
		const popup = target.closest("[data-fls-popup]");
		if (popup) {
			getFilterValues(popup);
			window.flsPopup?.close();
		}
	}
});
document.addEventListener("input", (e) => {
	const slider = e.target.closest(".searchfilter__slider");
	if (slider) updatePrice(slider, slider.closest("[data-fls-popup]"));
});
function updatePrice(slider, popup) {
	const value = +slider.value;
	const min = +slider.min || 1e3;
	const max = +slider.max || 1e5;
	const percent = (value - min) / (max - min) * 100;
	const thumbWidth = 20;
	const trackWidth = slider.offsetWidth - thumbWidth;
	const leftPercent = (thumbWidth / 2 + percent / 100 * trackWidth) / slider.offsetWidth * 100;
	const display = popup.querySelector("[data-searchfilter-price]");
	if (display) {
		display.textContent = value >= 1e3 ? `$${Math.round(value / 1e3)}k` : `$${value}`;
		display.style.left = leftPercent + "%";
	}
}
function getFilterValues(popup) {
	const values = {};
	popup.querySelectorAll("[data-searchfilter]").forEach((group) => {
		const name = group.dataset.searchfilter;
		const active = group.querySelector(".searchfilter__chip.--active");
		values[name] = active ? active.dataset.value : null;
	});
	const slider = popup.querySelector(".searchfilter__slider");
	if (slider) values.price = +slider.value;
	return values;
}
var initSlider = document.querySelector(".searchfilter__slider");
if (initSlider) updatePrice(initSlider, initSlider.closest("[data-fls-popup]"));
//#endregion
