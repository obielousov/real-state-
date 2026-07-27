import "./header.js";
import "./slider.js";
import "./auth.js";
/* empty css             */
//#region src/components/pages/securitynumber/securitynumber.js
var securityNumber = document.querySelector("[data-fls-securitynumber]");
if (securityNumber) {
	const otpFields = securityNumber.querySelectorAll(".form__otp-field");
	otpFields.forEach((field, index) => {
		field.addEventListener("input", () => {
			if (field.value.length >= 1 && index < otpFields.length - 1) otpFields[index + 1].focus();
		});
		field.addEventListener("keydown", (e) => {
			if (e.key === "Backspace" && !field.value && index > 0) otpFields[index - 1].focus();
		});
		field.addEventListener("paste", (e) => {
			e.preventDefault();
			(e.clipboardData || window.clipboardData).getData("text").replace(/\D/g, "").split("").forEach((digit, i) => {
				const targetIndex = index + i;
				if (targetIndex < otpFields.length) otpFields[targetIndex].value = digit;
			});
			const nextEmpty = [...otpFields].find((f) => !f.value);
			if (nextEmpty) nextEmpty.focus();
			else otpFields[otpFields.length - 1].focus();
		});
	});
}
//#endregion
