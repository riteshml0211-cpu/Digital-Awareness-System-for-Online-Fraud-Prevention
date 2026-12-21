# Digital Awareness System for Online Fraud Prevention

A responsive, accessible bilingual web application designed for community residents in Bagalkot, Karnataka, senior citizens, and first-time digital payment users to spot, prevent, and report online fraud in plain, jargon-free language.

## 🌟 Core Features & Modules

1. **Hero Section & Emergency 1930 Callout**
   - High-contrast emergency callout card highlighting India's **National Cyber Crime Helpline: 1930** with direct tap-to-call functionality and direct links to **cybercrime.gov.in**.
2. **Common Online Frauds (Interactive Topic Cards)**
   - Plain-language breakdowns covering **UPI & QR Code Scams**, **OTP, PIN & Password Theft**, **Fake Customer Care & Impersonation**, **Phishing Links & Malicious APKs**, and **Digital Arrest & Authority Impersonation**.
   - Features realistic SMS/WhatsApp scam mockups, warning signs (Red Flags), and safe action checklists.
3. **Practical Safety Checklists**
   - Interactive daily digital hygiene checklist with progress tracking and persistent `localStorage` saving.
4. **Spot the Scam: Scenario-Based Mini Quiz**
   - 5-question interactive scenario quiz providing immediate educational feedback and scoring summaries.
5. **Official Sources & Reporting Directory (India)**
   - Verified links to the National Cyber Crime Reporting Portal, RBI Kehta Hai, and Sanchar Saathi (Chakshu), along with a step-by-step **"What to do in the first 30 minutes if scammed"** Golden Hour guide.
6. **Accessibility & Bilingual Support**
   - Instant toggle between **English** and **Kannada (ಕನ್ನಡ)**.
   - Adjustable **Text Size (Normal / Large)** toggle.
   - Built-in **Read-Aloud (Text-to-Speech)** audio helper for senior citizens and low-literacy users.

---

## 🛠️ Technology Stack

- **Frontend**: React 19, TypeScript, Tailwind CSS v4, Lucide React icons.
- **Build Tool**: Vite.
- **Audio API**: Web Speech API (`window.speechSynthesis`).
- **Persistence**: Browser `localStorage`.

---

## 🚀 Getting Started

### Prerequisites
- Node.js (v18+)
- npm

### Installation & Development
1. Clone or open the repository.
2. Install dependencies:
   ```bash
   npm install
   ```
3. Run the development server:
   ```bash
   npm run dev
   ```
4. Build for production:
   ```bash
   npm run build
   ```

---

## 🏛️ Credits & Disclaimer

- **Community Project Prototype**: Dept. of Computer Science & Engineering, Basaveshwar Engineering College, Bagalkot.
- **Disclaimer**: This platform is an educational community awareness prototype. It does not investigate complaints or replace official government portals. Always verify current instructions on official government websites.
