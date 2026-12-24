# PassGuard — Digital Password Strength Awareness Tool

A lightweight, privacy-first frontend project built with pure **HTML, CSS, and minimal JavaScript**.

**Live Demo:** [https://passguard-seven.vercel.app/](https://passguard-seven.vercel.app/)

## Features
- **Real-Time Password Strength Meter:** Scores passwords into *Weak*, *Fair*, *Good*, or *Strong* with clear visual and text feedback.
- **Security Checklist:** Tracks length (`12+` characters), uppercase/lowercase mix, numbers, and special symbols.
- **Common Pattern Warnings:** Flags predictable words (`password`, `123456`, `qwerty`, `welcome`, `admin`) and repeated characters (`aaa`).
- **Show/Hide Toggle & Quick Demo Examples:** One-click *Weak*, *Fair*, and *Strong Passphrase* presets for easy live demonstrations.
- **100% Client-Side Privacy:** No API calls or storage—passwords never leave your browser.

## Project Files
- `index.html` — Semantic page layout, analyzer form, checklist, and educational cards
- `style.css` — Responsive layout, color tokens, accessible focus rings, and strength meter styling
- `script.js` — Client-side password scoring logic (`evaluatePassword`) and DOM updates

## How to Run Locally
Open [index.html](index.html) directly in any browser, or serve locally:
```bash
python3 -m http.server 4173
```
Then open `http://localhost:4173/`.
