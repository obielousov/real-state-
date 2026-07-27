import "./header.js";
import "./select.js";
import "./searchtop.js";
import "./main.js";
import "./watcher.js";
/* empty css    */
/* empty css      */
//#region src/components/pages/agents/agents.js
var CARDS_PER_PAGE = 12;
var MAX_VISIBLE_PAGES = 5;
document.addEventListener("DOMContentLoaded", () => {
	const container = document.querySelector("[data-fls-pagination]");
	const cards = document.querySelectorAll(".body-agent__item");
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
