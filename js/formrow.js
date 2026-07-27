//#region src/components/forms/formrow/formrow.js
document.querySelectorAll("[data-fls-formrow]").forEach((row) => {
	const input = row.querySelector(".form__input");
	const eyeBtn = row.querySelector("[data-fls-formrow-eye]");
	if (!input || !eyeBtn) return;
	if (input.type === "password") {
		row.classList.add("form__row--password");
		eyeBtn.addEventListener("click", () => {
			const isPassword = input.type === "password";
			input.type = isPassword ? "text" : "password";
			eyeBtn.classList.toggle("form__eye--visible", !isPassword);
		});
	}
});
//#endregion
