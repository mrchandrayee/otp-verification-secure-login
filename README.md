# OTP Verification — Secure Login

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/otp-verification-secure-login/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A runnable recreation of the uploaded 18.53-second screen recording (720 × 1280, 30 fps).

## Screens reproduced

### 1. Secure Login
- Phone icon and "Secure Login" heading
- Phone number field with `(555) 000-0000` placeholder
- "Get Verification Code" button
- Phone number is validated as 10 digits before continuing

### 2. Verify OTP
- "Verify OTP" heading and sent-to phone number
- Six separate OTP input boxes
- On-screen numeric keypad: 1–9, Clear, 0, Del
- "Verify & Proceed" button
- Demo hint: **Use code 123456**
- Supports physical keyboard input, paste, backspace and arrow navigation

### 3. Success
- Green success indicator
- "Welcome Aboard!" message
- "Your identity has been verified successfully."
- Done button returns to the phone entry screen

## Demo behavior
This is a front-end demo only. Enter any valid 10-digit phone number, then enter **123456** to see the success screen. No SMS is sent and no real identity verification takes place.

## Files
- `index.html` — three screens and OTP keypad
- `style.css` — layout, card styling, colors and responsive behavior
- `script.js` — phone validation, OTP entry, demo verification and screen transitions
- `README.md` — setup and implementation notes

## Run locally
Extract the ZIP and open `index.html` in a modern browser. No npm, build tools, external libraries, or internet connection required.

## Source fidelity
The upload is a screen recording of an editor/live preview, not the original source repository. Visible interface text and behavior have been recreated from the video. The screen recording does not expose the complete original HTML/CSS/JavaScript, so the implementation is reconstructed rather than byte-for-byte source recovery.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
