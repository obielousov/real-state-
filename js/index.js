import "./header.js";
import "./slider.js";
import "./select.js";
import "./main.js";
/* empty css           */
/* empty css              */
import "./watcher.js";
/* empty css    */
import "./articles.js";
/* empty css      */
//#region src/components/pages/index/index.js
function setCurrentDate() {
	const dateEl = document.querySelector("[data-fls-current-date] .top-form__date-text");
	if (!dateEl) return;
	const now = /* @__PURE__ */ new Date();
	dateEl.textContent = `${String(now.getDate()).padStart(2, "0")}-${String(now.getMonth() + 1).padStart(2, "0")}-${now.getFullYear()}`;
}
window.addEventListener("load", setCurrentDate);
var initSlider = () => {
	const $slider = document.querySelector(".properties-slider__slider");
	if (!$slider?.swiper) return requestAnimationFrame(initSlider);
	Object.assign($slider.swiper.params, {
		slidesPerView: 1.05,
		spaceBetween: 30
	});
	$slider.swiper.update();
};
requestAnimationFrame(initSlider);
//#endregion
