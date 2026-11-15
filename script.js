const phoneScreen = document.getElementById("phoneScreen");
const otpScreen = document.getElementById("otpScreen");
const successScreen = document.getElementById("successScreen");
const phoneInput = document.getElementById("phoneInput");
const phoneError = document.getElementById("phoneError");
const otpError = document.getElementById("otpError");
const otpBoxes = [...document.querySelectorAll("#otpInputs input")];
const verifyButton = document.getElementById("verifyCode");
const progressLine = document.getElementById("progressLine");
let phoneNumber = "";

function showScreen(screen) {
  [phoneScreen, otpScreen, successScreen].forEach((item) => {
    item.hidden = item !== screen;
  });
}

function digitsOnly(value) {
  return value.replace(/\D/g, "");
}

phoneInput.addEventListener("input", () => {
  const digits = digitsOnly(phoneInput.value).slice(0, 10);
  phoneInput.value = digits.length > 6
    ? `(${digits.slice(0, 3)}) ${digits.slice(3, 6)}-${digits.slice(6)}`
    : digits.length > 3
      ? `(${digits.slice(0, 3)}) ${digits.slice(3)}`
      : digits;
  phoneError.textContent = "";
});

document.getElementById("sendCode").addEventListener("click", () => {
  const digits = digitsOnly(phoneInput.value);
  if (digits.length !== 10) {
    phoneError.textContent = "Please enter a valid 10-digit phone number.";
    phoneInput.focus();
    return;
  }
  phoneNumber = phoneInput.value;
  document.getElementById("sentNumber").textContent = phoneNumber;
  progressLine.style.width = "66.666%";
  otpBoxes.forEach((box) => box.value = "");
  otpError.textContent = "";
  updateVerifyState();
  showScreen(otpScreen);
  otpBoxes[0].focus();
});

function currentCode() {
  return otpBoxes.map((box) => box.value).join("");
}

function updateVerifyState() {
  verifyButton.disabled = currentCode().length !== 6;
}

function enterDigit(digit) {
  const emptyIndex = otpBoxes.findIndex((box) => !box.value);
  if (emptyIndex === -1) return;
  otpBoxes[emptyIndex].value = digit;
  otpBoxes[emptyIndex].focus();
  otpError.textContent = "";
  updateVerifyState();
}

otpBoxes.forEach((box, index) => {
  box.addEventListener("input", () => {
    box.value = digitsOnly(box.value).slice(-1);
    if (box.value && index < otpBoxes.length - 1) otpBoxes[index + 1].focus();
    otpError.textContent = "";
    updateVerifyState();
  });
  box.addEventListener("keydown", (event) => {
    if (event.key === "Backspace" && !box.value && index > 0) {
      otpBoxes[index - 1].value = "";
      otpBoxes[index - 1].focus();
      updateVerifyState();
    }
    if (event.key === "ArrowLeft" && index > 0) otpBoxes[index - 1].focus();
    if (event.key === "ArrowRight" && index < otpBoxes.length - 1) otpBoxes[index + 1].focus();
  });
  box.addEventListener("paste", (event) => {
    const pasted = digitsOnly(event.clipboardData.getData("text")).slice(0, 6);
    if (!pasted) return;
    event.preventDefault();
    pasted.split("").forEach((digit, i) => { otpBoxes[i].value = digit; });
    otpBoxes[Math.min(pasted.length, 5)].focus();
    updateVerifyState();
  });
});

document.getElementById("keypad").addEventListener("click", (event) => {
  const button = event.target.closest("button");
  if (!button) return;
  if (button.dataset.key) enterDigit(button.dataset.key);
  if (button.dataset.action === "clear") {
    otpBoxes.forEach((box) => box.value = "");
    otpBoxes[0].focus();
  }
  if (button.dataset.action === "delete") {
    const filled = otpBoxes.filter((box) => box.value);
    if (filled.length) {
      const last = filled[filled.length - 1];
      last.value = "";
      last.focus();
    }
  }
  updateVerifyState();
});

verifyButton.addEventListener("click", () => {
  if (currentCode().length !== 6) return;
  if (currentCode() !== "123456") {
    otpError.textContent = "Incorrect code. Please try again.";
    otpBoxes.forEach((box) => box.value = "");
    updateVerifyState();
    otpBoxes[0].focus();
    return;
  }
  otpError.textContent = "";
  progressLine.style.width = "100%";
  showScreen(successScreen);
});

document.getElementById("doneButton").addEventListener("click", () => {
  phoneInput.value = "";
  phoneNumber = "";
  phoneError.textContent = "";
  otpError.textContent = "";
  progressLine.style.width = "33.333%";
  showScreen(phoneScreen);
  phoneInput.focus();
});
