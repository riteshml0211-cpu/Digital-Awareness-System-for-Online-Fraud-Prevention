export interface ScamTopic {
  id: string;
  icon: string;
  title: { en: string; kn: string };
  tagline: { en: string; kn: string };
  howItWorks: { en: string; kn: string };
  redFlags: { en: string; kn: string }[];
  sampleMessage: { sender: string; text: { en: string; kn: string } };
  whatToDo: { en: string; kn: string }[];
}

export interface ChecklistItem {
  id: string;
  category: { en: string; kn: string };
  title: { en: string; kn: string };
  description: { en: string; kn: string };
}

export interface QuizQuestion {
  id: number;
  scenario: { en: string; kn: string };
  senderInfo: { en: string; kn: string };
  options: { id: string; text: { en: string; kn: string }; isCorrect: boolean; explanation: { en: string; kn: string } }[];
}

export interface OfficialResource {
  name: { en: string; kn: string };
  type: 'helpline' | 'portal' | 'advisory';
  contact: string;
  url?: string;
  description: { en: string; kn: string };
}

export const scamTopicsData: ScamTopic[] = [
  {
    id: 'upi-qr',
    icon: 'QrCode',
    title: {
      en: 'UPI & QR Code Scams',
      kn: 'UPI ಮತ್ತು QR ಕೋಡ್ ವಂಚನೆಗಳು'
    },
    tagline: {
      en: 'Traps involving fake payment requests and "scan to receive money" tricks.',
      kn: 'ಹಣ ಸ್ವೀಕರಿಸಲು ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿಸುವ ನಕಲಿ ವಂಚನೆಗಳು.'
    },
    howItWorks: {
      en: 'Scammers trick you into believing that scanning a QR code or approving a UPI collect request will send money into your account. In reality, entering your UPI PIN authorizes money transfer OUT of your account.',
      kn: 'QR ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿದರೆ ಅಥವಾ UPI ವಿನಂತಿಯನ್ನು ಒಪ್ಪಿಗೆ ನೀಡಿದರೆ ನಿಮ್ಮ ಖಾತೆಗೆ ಹಣ ಬರುತ್ತದೆ ಎಂದು ವಂಚಕರು ನಂಬಿಸುತ್ತಾರೆ. ವಾಸ್ತವದಲ್ಲಿ, ನಿಮ್ಮ UPI PIN ನಮೂದಿಸಿದಾಗ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತಗೊಳ್ಳುತ್ತದೆ.'
    },
    redFlags: [
      {
        en: 'Someone claims you won a prize or refund and asks you to scan a QR code to "receive" it.',
        kn: 'ನೀವು ಬಹುಮಾನ ಅಥವಾ ಮರುಪಾವತಿ ಗೆದ್ದಿದ್ದೀರಿ ಎಂದು ಹೇಳಿ QR ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಲು ಕೇಳುವುದು.'
      },
      {
        en: 'Being asked to enter your 4 or 6-digit UPI PIN to receive money (Legitimate UPI transfers NEVER require a PIN to receive funds).',
        kn: 'ಹಣ ಸ್ವೀಕರಿಸಲು UPI PIN ನಮೂದಿಸುವಂತೆ ಕೇಳುವುದು (ಹಣ ಸ್ವೀಕರಿಸಲು ಎಂದಿಗೂ PIN ಅಗತ್ಯವಿಲ್ಲ).'
      }
    ],
    sampleMessage: {
      sender: 'PAY-CASHBACK / UPI ALERT',
      text: {
        en: 'Dear User, your Cashback of Rs. 5,000 is waiting. Scan the attached QR code and enter UPI PIN immediately to credit money to your bank.',
        kn: 'ಪ್ರಯೋಜಕರೇ, ನಿಮ್ಮ ರೂ. 5,000 ಕ್ಯಾಶ್‌ಬ್ಯಾಕ್ ಸಿದ್ಧವಾಗಿದೆ. ಹಣ ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿ UPI PIN ನಮೂದಿಸಿ.'
      }
    },
    whatToDo: [
      {
        en: 'Remember: Receiving money on UPI NEVER requires entering a UPI PIN.',
        kn: 'ನೆನಪಿಡಿ: UPI ನಲ್ಲಿ ಹಣ ಸ್ವೀಕರಿಸಲು ಎಂದಿಗೂ UPI PIN ಬೇಕಾಗಿಲ್ಲ.'
      },
      {
        en: 'Never scan unknown QR codes sent by strangers on WhatsApp, OLX, or marketplace chats.',
        kn: 'WhatsApp ಅಥವಾ OLX ನಲ್ಲಿ ಅಪರಿಚಿತರು ಕಳುಹಿಸುವ QR ಕೋಡ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಸ್ಕಾನ್ ಮಾಡಬೇಡಿ.'
      }
    ]
  },
  {
    id: 'otp-pin',
    icon: 'KeyRound',
    title: {
      en: 'OTP, PIN & Password Theft',
      kn: 'OTP, PIN ಮತ್ತು ಪಾಸ್‌ವರ್ಡ್ ಕಳವು'
    },
    tagline: {
      en: 'Fake bank calls or SMS claiming your account will be blocked unless you share OTP.',
      kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ಬ್ಲಾಕ್ ಆಗುತ್ತದೆ ಎಂದು ಹೆದರಿಸಿ OTP ಕೇಳುವ ನಕಲಿ ಕರೆಗಳು.'
    },
    howItWorks: {
      en: 'Fraudsters pose as bank managers, credit card executives, or telecom officials, creating panic that your account, ATM card, or SIM will be blocked unless you instantly share your OTP or password.',
      kn: 'ವಂಚಕರು ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗಳಂತೆ ನಟಿಸಿ, OTP ನೀಡದಿದ್ದರೆ ನಿಮ್ಮ ATM ಕಾರ್ಡ್ ಅಥವಾ ಬ್ಯಾಂಕ್ ಖಾತೆ ಮುಚ್ಚಲ್ಪಡುತ್ತದೆ ಎಂದು ಭಯ ಹುಟ್ಟಿಸುತ್ತಾರೆ.'
    },
    redFlags: [
      {
        en: 'Callers threatening immediate service suspension or police action if OTP is not disclosed.',
        kn: 'OTP ನೀಡದಿದ್ದರೆ ತಕ್ಷಣವೇ ಸೇವೆ ರದ್ದು ಅಥವಾ ಪೊಲೀಸ್ ಕ್ರಮದ ಬೆದರಿಕೆ ಹಾಕುವುದು.'
      },
      {
        en: 'SMS messages with suspicious links urging you to update KYC immediately.',
        kn: 'ತಕ್ಷಣ KYC ನವೀಕರಿಸಲು ಸೂಚಿಸುವ ಶಂಕಿತ ಲಿಂಕ್‌ಗಳಿರುವ SMS ಸಂದೇಶಗಳು.'
      }
    ],
    sampleMessage: {
      sender: 'AX-HDFC-BK',
      text: {
        en: 'Your HDFC Bank Debit Card is blocked due to non-KYC update. Click http://hdfc-kyc-update.com immediately to verify or call 9876543210.',
        kn: 'ನಿಮ್ಮ HDFC ಬ್ಯಾಂಕ್ ಡೆಬಿಟ್ ಕಾರ್ಡ್ KYC ಕಾರಣದಿಂದ ಬ್ಲಾಕ್ ಆಗಿದೆ. ತಕ್ಷಣ http://hdfc-kyc-update.com ಲಿಂಕ್ ಕ್ಲಿಕ್ ಮಾಡಿ.'
      }
    },
    whatToDo: [
      {
        en: 'Never share your OTP, PIN, ATM card number, or CVV with anyone under any circumstance.',
        kn: 'ಯಾರೇ ಕೇಳಿದರೂ ನಿಮ್ಮ OTP, PIN, ATM ಕಾರ್ಡ್ ಸಂಖ್ಯೆ ಅಥವಾ CVV ಅನ್ನು ಎಂದಿಗೂ ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'
      },
      {
        en: 'Real banks and government officials will NEVER ask for your OTP or password over phone.',
        kn: 'ಯಾವ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಅಥವಾ ಸರ್ಕಾರಿ ಅಧಿಕಾರಿಯೂ ಫೋನ್‌ನಲ್ಲಿ OTP ಕೇಳುವುದಿಲ್ಲ.'
      }
    ]
  },
  {
    id: 'fake-support',
    icon: 'Headphones',
    title: {
      en: 'Fake Customer Care & Impersonation',
      kn: 'ನಕಲಿ ಗ್ರಾಹಕ ಸೇವೆ ಮತ್ತು ವ್ಯಕ್ತಿ ವೇಷಧಾರಣೆ'
    },
    tagline: {
      en: 'Fraudulent helpline numbers posted online for banks, airlines, couriers, or electricity.',
      kn: 'ಬ್ಯಾಂಕ್, ವಿದ್ಯುತ್ ಅಥವಾ ಕೊರಿಯರ್ ಹೆಸರಿನಲ್ಲಿ ಇಂಟರ್ನೆಟ್‌ನಲ್ಲಿರುವ ನಕಲಿ ಹೆಲ್ಪ್‌ಲೈನ್ ಸಂಖ್ಯೆಗಳು.'
    },
    howItWorks: {
      en: 'Scammers upload fake customer care phone numbers on search engines or social media. When you call for help with a refund, train ticket, or bill, they ask you to download remote desktop apps (AnyDesk, TeamViewer) to steal your bank details.',
      kn: 'ಗ್ರಾಹಕ ಸೇವೆಗಾಗಿ ಇಂಟರ್ನೆಟ್‌ನಲ್ಲಿ ಹುಡುಕಿದಾಗ ಸಿಗುವ ನಕಲಿ ಸಂಖ್ಯೆಗಳಿಗೆ ಕರೆ ಮಾಡಿದರೆ, ಅವರು AnyDesk ನಂತಹ ಅಪ್ಲಿಕೇಶನ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳಿ ನಿಮ್ಮ ಖಾತೆ ದೋಚುತ್ತಾರೆ.'
    },
    redFlags: [
      {
        en: 'Customer care numbers found on random search engine ads instead of official mobile apps.',
        kn: 'ಅಧಿಕೃತ ಆಪ್ ಬದಲಿಗೆ ಗೂಗಲ್ ಹುಡುಕಾಟದ ಜಾಹೀರಾತುಗಳಲ್ಲಿ ಸಿಗುವ ನಕಲಿ ಗ್ರಾಹಕ ಸೇವಾ ಸಂಖ್ಯೆಗಳು.'
      },
      {
        en: 'Instructions to install apps like AnyDesk, TeamViewer, or QuickSupport for "verification".',
        kn: 'ಪರಿಶೀಲನೆಗಾಗಿ AnyDesk ಅಥವಾ TeamViewer ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಲು ಹೇಳುವುದು.'
      }
    ],
    sampleMessage: {
      sender: 'BESCOM-HELP',
      text: {
        en: 'Your electricity power will be disconnected tonight due to unpaid bill. Pay immediately by calling our helpline 9812345678.',
        kn: 'ಬಾಕಿ ಬಿಲ್ ಪಾವತಿಸದ ಕಾರಣ ಇಂದು ರಾತ್ರಿ ನಿಮ್ಮ ವಿದ್ಯುತ್ ಸಂಪರ್ಕ ಕಡಿತಗೊಳ್ಳಲಿದೆ. ನಮ್ಮ ಸಹಾಯವಾಣಿ 9812345678 ಗೆ ಕರೆ ಮಾಡಿ.'
      }
    },
    whatToDo: [
      {
        en: 'Always use official mobile apps (e.g., SBI YONO, HDFC NetBanking) or official website domains (.gov.in or verified .com).',
        kn: 'ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಮೊಬೈಲ್ ಆಪ್‌ಗಳು ಅಥವಾ ಅಧಿಕೃತ ವೆಬ್‌ಸೈಟ್‌ಗಳನ್ನು ಮಾತ್ರ ಬಳಸಿ.'
      },
      {
        en: 'Never install screen-sharing or remote access apps at the request of unknown callers.',
        kn: 'ಅಪರಿಚಿತರ ಮಾತನ್ನು ಕೇಳಿ ಸ್ಕ್ರೀನ್-ಶೇರಿಂಗ್ ಆಪ್‌ಗಳನ್ನು ಎಂದಿಗೂ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ.'
      }
    ]
  },
  {
    id: 'phishing-apks',
    icon: 'FileCode',
    title: {
      en: 'Phishing Links & Malicious APKs',
      kn: 'ಫಿಶಿಂಗ್ ಲಿಂಕ್‌ಗಳು ಮತ್ತು ನಕಲಿ APK ಫೈಲ್‌ಗಳು'
    },
    tagline: {
      en: 'Fake parcel tracking apps, lottery rewards, government schemes, or loan apps.',
      kn: 'ನಕಲಿ ಪಾರ್ಸೆಲ್ ಟ್ರ್ಯಾಕಿಂಗ್ ಆಪ್‌ಗಳು, ಲಾಟರಿ ಬಹುಮಾನ ಅಥವಾ ಸರ್ಕಾರದ ಯೋಜನೆಗಳ ಹೆಸರಿನಲ್ಲಿ APK ಲಿಂಕ್‌ಗಳು.'
    },
    howItWorks: {
      en: 'Scammers send WhatsApp messages or SMS with malicious links (.apk files) claiming you have a waiting parcel at Indian Post or won a lottery. Once installed, the app steals your SMS, contacts, and banking credentials.',
      kn: 'ಪೋಸ್ಟ್ ಆಫೀಸ್‌ನಲ್ಲಿ ಪಾರ್ಸೆಲ್ ಇದೆ ಅಥವಾ ಲಾಟರಿ ಬಂದಿದೆ ಎಂದು WhatsApp ಮೂಲಕ ಕಳುಹಿಸುವ .apk ಫೈಲ್ ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಿಸಿದರೆ ಫೋನ್‌ನ ಎಲ್ಲಾ ಮಾಹಿತಿ ಕಳುವಾಗುತ್ತದೆ.'
    },
    redFlags: [
      {
        en: 'Android application files (.apk) sent directly via WhatsApp or download links from unknown numbers.',
        kn: 'WhatsApp ಮೂಲಕ ನೇರವಾಗಿ ಬರುವ ಅಥವಾ ಅಪರಿಚಿತ ನಂಬರ್‌ಗಳಿಂದ ಬರುವ .apk ಫೈಲ್ ಡೌನ್‌ಲೋಡ್ ಲಿಂಕ್‌ಗಳು.'
      },
      {
        en: 'Promises of instant loans without documents or massive lottery winnings for a small processing fee.',
        kn: 'ಯಾವುದೇ ದಾಖಲೆಗಳಿಲ್ಲದೆ ತಕ್ಷಣ ಸಾಲ ಅಥವಾ ದೊಡ್ಡ ಮೊತ್ತದ ಲಾಟರಿ ಬಹುಮಾನದ ಆಮಿಷ.'
      }
    ],
    sampleMessage: {
      sender: 'INDIA-POST',
      text: {
        en: 'Your parcel could not be delivered because address is incorrect. Update address immediately by downloading IndiaPost app: http://post-track-update.apk',
        kn: 'ವಿಳಾಸ ತಪ್ಪಾಗಿರುವುದರಿಂದ ನಿಮ್ಮ ಪಾರ್ಸೆಲ್ ತಲುಪಿಲ್ಲ. ಈ ಲಿಂಕ್ ಮೂಲಕ IndiaPost ಆಪ್ ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ ವಿಳಾಸ ನವೀಕರಿಸಿ: http://post-track-update.apk'
      }
    },
    whatToDo: [
      {
        en: 'Never download applications from outside official stores like Google Play Store or Apple App Store.',
        kn: 'Google Play Store ಹೊರತುಪಡಿಸಿ ಬೇರೆ ಯಾವುದೇ ಮೂಲದಿಂದ ಆಪ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಬೇಡಿ.'
      },
      {
        en: 'Do not click on shortened URLs (bit.ly, tinyurl) sent by unknown senders.',
        kn: 'ಅಪರಿಚಿತರು ಕಳುಹಿಸುವ ಚಿಕ್ಕ ಲಿಂಕ್‌ಗಳನ್ನು (bit.ly ಇತ್ಯಾದಿ) ಕ್ಲಿಕ್ ಮಾಡಬೇಡಿ.'
      }
    ]
  },
  {
    id: 'digital-arrest',
    icon: 'ShieldAlert',
    title: {
      en: 'Digital Arrest & Authority Impersonation',
      kn: 'ಡಿಜಿಟಲ್ ಅರೆಸ್ಟ್ ಮತ್ತು ನಕಲಿ ಅಧಿಕಾರಿಗಳ ಬೆದರಿಕೆ'
    },
    tagline: {
      en: 'Fake video calls from CBI, Narcotics, Customs, or Police threatening imprisonment.',
      kn: 'CBI, ಕಸ್ಟಮ್ಸ್ ಅಥವಾ ಪೊಲೀಸ್ ಸೋಗಿನಲ್ಲಿ ವೀಡಿಯೊ ಕರೆ ಮಾಡಿ ಬಂಧನದ ಬೆದರಿಕೆ ಹಾಕುವುದು.'
    },
    howItWorks: {
      en: 'Fraudsters impersonate law enforcement officers on Skype or WhatsApp video calls, wearing fake uniforms in a mock police station set. They claim your Aadhaar or phone number was used in money laundering or drug trafficking, forcing you to stay on video call ("digital arrest") and transfer money for "verification".',
      kn: 'ವಂಚಕರು ವೀಡಿಯೊ ಕರೆ ಮಾಡಿ ನಿಮ್ಮ ಆಧಾರ್ ಕಾರ್ಡ್ ಅಥವಾ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಪರಾಧ ಪ್ರಕರಣದಲ್ಲಿ ಸಿಲುಕಿದೆ ಎಂದು ಬೆದರಿಸಿ, ಹಣ ವರ್ಗಾವಣೆ ಮಾಡಲು ಒತ್ತಾಯಿಸುತ್ತಾರೆ.'
    },
    redFlags: [
      {
        en: 'Police, CBI, or judges conducting interrogations or court hearings over WhatsApp or Skype video calls.',
        kn: 'ಪೊಲೀಸ್ ಅಥವಾ CBI ಅಧಿಕಾರಿಗಳು WhatsApp ವೀಡಿಯೊ ಕರೆ ಮೂಲಕ ವಿಚಾರಣೆ ನಡೆಸುವುದು.'
      },
      {
        en: 'Demands to transfer savings to a "RBI safe account" for court clearance.',
        kn: 'ನ್ಯಾಯಾಲಯದ ಪರಿಶೀಲನೆಗಾಗಿ ನಿಮ್ಮ ಹಣವನ್ನು "RBI ಸುರಕ್ಷಿತ ಖಾತೆಗೆ" ವರ್ಗಾಯಿಸುವಂತೆ ಕೇಳುವುದು.'
      }
    ],
    sampleMessage: {
      sender: 'CYBER-POLICE',
      text: {
        en: 'URGENT: Your mobile number is involved in illegal parcel contraband. Join Skype video conference immediately to avoid immediate arrest warrant.',
        kn: 'ತುರ್ತು: ನಿಮ್ಮ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ ಅಕ್ರಮ ಕಳ್ಳಸಾಗಣೆಯಲ್ಲಿ ಭಾಗಿಯಾಗಿದೆ. ತಕ್ಷಣ ಸ್ಕೈಪ್ ವೀಡಿಯೊ ಕರೆಯಲ್ಲಿ ಹಾಜರಾಗಿ ಅಥವಾ ಬಂಧನ ವಾರಂಟ್ ಜಾರಿಯಾಗುತ್ತದೆ.'
      }
    },
    whatToDo: [
      {
        en: 'Indian Police or courts NEVER conduct arrests, interrogations, or financial settlements over video calls.',
        kn: 'ಭಾರತೀಯ ಪೊಲೀಸರು ಅಥವಾ ನ್ಯಾಯಾಲಯಗಳು ಎಂದಿಗೂ ವೀಡಿಯೊ ಕರೆ ಮೂಲಕ ಬಂಧನ ಅಥವಾ ಹಣಕಾಸು ವ್ಯವಹಾರ ನಡೆಸುವುದಿಲ್ಲ.'
      },
      {
        en: 'Disconnect the call immediately, do not panic, and report to Cyber Crime Helpline 1930.',
        kn: 'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ, ಭಯಪಡಬೇಡಿ ಮತ್ತು ಸೈಬರ್ ಕ್ರೈಮ್ ಸಹಾಯವಾಣಿ 1930 ಗೆ ವರದಿ ಮಾಡಿ.'
      }
    ]
  }
];

export const safetyChecklistData: ChecklistItem[] = [
  {
    id: 'c1',
    category: { en: 'UPI & Payments', kn: 'ಯುಪಿಐ ಮತ್ತು ಪಾವತಿಗಳು' },
    title: {
      en: 'Never share OTP, PIN or CVV',
      kn: 'OTP, PIN ಅಥವಾ CVV ಅನ್ನು ಯಾರಿಗೂ ಹೇಳಬೇಡಿ'
    },
    description: {
      en: 'Bank staff, police, and customer care executives will never ask for your confidential PIN or OTP.',
      kn: 'ಬ್ಯಾಂಕ್ ಸಿಬ್ಬಂದಿ, ಪೊಲೀಸರು ಅಥವಾ ಗ್ರಾಹಕ ಸೇವಾಧಿಕಾರಿಗಳು ಎಂದಿಗೂ ನಿಮ್ಮ ರಹಸ್ಯ PIN ಅಥವಾ OTP ಕೇಳುವುದಿಲ್ಲ.'
    }
  },
  {
    id: 'c2',
    category: { en: 'Browsing & Links', kn: 'ಬ್ರೌಸಿಂಗ್ ಮತ್ತು ಲಿಂಕ್‌ಗಳು' },
    title: {
      en: 'Verify URLs and Sender IDs',
      kn: 'ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸ ಮತ್ತು ಕಳುಹಿಸುವವರ ಐಡಿ ಪರಿಶೀಲಿಸಿ'
    },
    description: {
      en: 'Always check if website addresses end with official domains like .gov.in or recognized bank domains before entering login details.',
      kn: 'ಲಾಗಿನ್ ಮಾಡುವ ಮುನ್ನ ವೆಬ್‌ಸೈಟ್ ವಿಳಾಸವು .gov.in ಅಥವಾ ಅಧಿಕೃತ ಬ್ಯಾಂಕ್ ಡೊಮೇನ್ ಹೊಂದಿದೆಯೇ ಎಂದು ಪರಿಶೀಲಿಸಿ.'
    }
  },
  {
    id: 'c3',
    category: { en: 'Device Safety', kn: 'ಸಾಧನ ಭದ್ರತೆ' },
    title: {
      en: 'Do not install unknown APK files',
      kn: 'ಅಪರಿಚಿತ APK ಫೈಲ್‌ಗಳನ್ನು ಇನ್‌ಸ್ಟಾಲ್ ಮಾಡಬೇಡಿ'
    },
    description: {
      en: 'Only download applications directly from Google Play Store or Apple App Store. Avoid apps shared on chat groups.',
      kn: 'Google Play Store ಅಥವಾ Apple App Store ನಿಂದ ಮಾತ್ರ ಆಪ್‌ಗಳನ್ನು ಡೌನ್‌ಲೋಡ್ ಮಾಡಿ.'
    }
  },
  {
    id: 'c4',
    category: { en: 'Customer Care', kn: 'ಗ್ರಾಹಕ ಸೇವೆ' },
    title: {
      en: 'Use official numbers from bank passbooks or apps',
      kn: 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ ಅಥವಾ ಅಧಿಕೃತ ಆಪ್‌ಗಳಲ್ಲಿರುವ ಸಂಖ್ಯೆಗಳನ್ನು ಬಳಸಿ'
    },
    description: {
      en: 'Do not dial customer care numbers found in random web search results or social media ads.',
      kn: 'ಯಾದೃಚ್ಛಿಕ ವೆಬ್ ಹುಡುಕಾಟದ ಜಾಹೀರಾತುಗಳಲ್ಲಿ ಸಿಗುವ ಗ್ರಾಹಕ ಸೇವಾ ಸಂಖ್ಯೆಗಳಿಗೆ ಕರೆ ಮಾಡಬೇಡಿ.'
    }
  },
  {
    id: 'c5',
    category: { en: 'Account Hygiene', kn: 'ಖಾತೆ ಭದ್ರತೆ' },
    title: {
      en: 'Enable 2-Factor Authentication (2FA)',
      kn: 'ದ್ವಿಪಥ ದೃಢೀಕರಣ (2FA) ಸಕ್ರಿಯಗೊಳಿಸಿ'
    },
    description: {
      en: 'Protect your WhatsApp, email, and netbanking accounts with secure PINs and fingerprint/face lock.',
      kn: 'ನಿಮ್ಮ WhatsApp, ಇಮೇಲ್ ಮತ್ತು ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಖಾತೆಗಳಿಗೆ ಭದ್ರವಾದ PIN ಮತ್ತು ಫಿಂಗರ್‌ಪ್ರಿಂಟ್ ಲಾಕ್ ಬಳಸಿ.'
    }
  }
];

export const quizQuestionsData: QuizQuestion[] = [
  {
    id: 1,
    scenario: {
      en: 'You receive a WhatsApp message stating you won Rs. 1,00,000 in Kaun Banega Crorepati (KBC) lottery. To claim the money, you are asked to pay Rs. 500 as processing fee via UPI.',
      kn: 'WhatsApp ಸಂದೇಶವೊಂದರಲ್ಲಿ ನಿಮಗೆ ರೂ. 1,00,000 ಲಾಟರಿ ಬಂದಿದೆ ಎಂದು ಬರುತ್ತದೆ. ಹಣ ಪಡೆಯಲು ರೂ. 500 ಪ್ರೊಸೆಸಿಂಗ್ ಫೀ ಪಾವತಿಸಲು ಕೇಳಲಾಗುತ್ತದೆ.'
    },
    senderInfo: {
      en: 'WhatsApp Message from +91-98765XXXXX',
      kn: 'WhatsApp ಸಂದೇಶ (+91-98765XXXXX)'
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Pay Rs. 500 immediately to claim the Rs. 1 lakh prize.',
          kn: 'ರೂ. 1 ಲಕ್ಷ ಬಹುಮಾನ ಪಡೆಯಲು ತಕ್ಷಣ ರೂ. 500 ಪಾವತಿಸುವುದು.'
        },
        isCorrect: false,
        explanation: {
          en: 'Incorrect! This is a classic lottery scam. Legitimate contests never require advance payment or processing fees to give winnings.',
          kn: 'ತಪ್ಪು! ಇದು ಲಾಟರಿ ವಂಚನೆ. ಯಾವುದೇ ಅಧಿಕೃತ ಸ್ಪರ್ಧೆಯು ಗೆದ್ದ ಹಣ ನೀಡಲು ಮುಂಗಡ ಹಣ ಕೇಳುವುದಿಲ್ಲ.'
        }
      },
      {
        id: 'b',
        text: {
          en: 'Ignore the message, block the number, and do not pay anything.',
          kn: 'ಸಂದೇಶವನ್ನು ನಿರ್ಲಕ್ಷಿಸಿ, ನಂಬರ್ ಬ್ಲಾಕ್ ಮಾಡಿ ಮತ್ತು ಹಣ ಪಾವತಿಸದಿರುವುದು.'
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Lottery winnings requiring advance fees are 100% fraudulent.',
          kn: 'ಸರಿಯ십ತು! ಮುಂಗಡ ಶುಲ್ಕ ಕೇಳುವ ಲಾಟರಿ ಕೊಡುಗೆಗಳು ಸಂಪೂರ್ಣ ವಂಚನೆಯಾಗಿರುತ್ತವೆ.'
        }
      }
    ]
  },
  {
    id: 2,
    scenario: {
      en: 'A person claiming to be your bank manager calls you and says your debit card is blocked. They ask for your 16-digit card number and OTP to unblock it instantly.',
      kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್ ಎಂದು ಹೇಳಿಕೊಳ್ಳುವ ವ್ಯಕ್ತಿಯು ಕರೆ ಮಾಡಿ, ಡೆಬಿಟ್ ಕಾರ್ಡ್ ಬ್ಲಾಕ್ ಆಗಿದೆ ಎಂದು ಹೇಳಿ 16 ಅಂಕಿಯ ಕಾರ್ಡ್ ಸಂಖ್ಯೆ ಮತ್ತು OTP ಕೇಳುತ್ತಾರೆ.'
    },
    senderInfo: {
      en: 'Phone Call from "Bank Manager"',
      kn: '"ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್" ಸೋಗಿನಲ್ಲಿ ಕರೆ'
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Share the OTP and card number because it is the bank manager.',
          kn: 'ಬ್ಯಾಂಕ್ ಮ್ಯಾನೇಜರ್ ಆಗಿರುವುದರಿಂದ OTP ಮತ್ತು ಕಾರ್ಡ್ ಸಂಖ್ಯೆ ನೀಡುವುದು.'
        },
        isCorrect: false,
        explanation: {
          en: 'Danger! Real bank managers or employees will never ask for OTP or card PIN over phone calls.',
          kn: 'ಅಪಾಯ! ನಿಜವಾದ ಬ್ಯಾಂಕ್ ಅಧಿಕಾರಿಗಳು ಫೋನ್‌ನಲ್ಲಿ ಎಂದಿಗೂ OTP ಅಥವಾ PIN ಕೇಳುವುದಿಲ್ಲ.'
        }
      },
      {
        id: 'b',
        text: {
          en: 'Disconnect the call immediately and refuse to share any details.',
          kn: 'ತಕ್ಷಣ ಕರೆ ಕಟ್ ಮಾಡಿ ಯಾವುದೇ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳದಿರುವುದು.'
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Never share OTP, PIN, or card details with anyone over the phone.',
          kn: 'ಸರಿಯ십ತು! ಫೋನ್‌ನಲ್ಲಿ ಯಾರೊಂದಿಗೂ OTP ಅಥವಾ ಕಾರ್ಡ್ ವಿವರಗಳನ್ನು ಹಂಚಿಕೊಳ್ಳಬೇಡಿ.'
        }
      }
    ]
  },
  {
    id: 3,
    scenario: {
      en: 'You want to check your electricity bill and search for "BESCOM customer care" on Google. You find a mobile number on a sponsored ad and dial it for assistance.',
      kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ ಪರಿಶೀಲಿಸಲು ಗೂಗಲ್‌ನಲ್ಲಿ "BESCOM customer care" ಎಂದು ಹುಡುಕಿದಾಗ ಬರುವ ಜಾಹೀರಾತು ಸಂಖ್ಯೆಗೆ ಕರೆ ಮಾಡುತ್ತೀರಿ.'
    },
    senderInfo: {
      en: 'Google Search Result Ad',
      kn: 'ಗೂಗಲ್ ಹುಡುಕಾಟದ ಜಾಹೀರಾತು ಸಂಖ್ಯೆ'
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Trust the search result ad and share your consumer ID and bank details.',
          kn: 'ಜಾಹೀರಾತು ಸಂಖ್ಯೆಯನ್ನು ನಂಬಿ ನಿಮ್ಮ ಗ್ರಾಹಕ ಐಡಿ ಮತ್ತು ಬ್ಯಾಂಕ್ ವಿವರ ನೀಡುವುದು.'
        },
        isCorrect: false,
        explanation: {
          en: 'Warning! Scammers frequently run fake sponsored ads on search engines to trick people into calling fraud helpline numbers.',
          kn: 'ಎಚ್ಚರಿಕೆ! ವಂಚಕರು ಗೂಗಲ್‌ನಲ್ಲಿ ನಕಲಿ ಜಾಹೀರಾತುಗಳನ್ನು ನೀಡಿ ಜನರನ್ನು ಮೋಸಗೊಳಿಸುತ್ತಾರೆ.'
        }
      },
      {
        id: 'b',
        text: {
          en: 'Use the official BESCOM mobile app or website printed on your electricity bill paper.',
          kn: 'ವಿದ್ಯುತ್ ಬಿಲ್ ಕಾಗದದಲ್ಲಿರುವ ಅಧಿಕೃತ ಆಪ್ ಅಥವಾ ವೆಬ್‌ಸೈಟ್ ಮಾತ್ರ ಬಳಸುವುದು.'
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Always rely on official printed bills or verified app domains (.gov.in / official portal).',
          kn: 'ಸರಿಯ십ತು! ಯಾವಾಗಲೂ ಅಧಿಕೃತ ಬಿಲ್ ಕಾಗದದಲ್ಲಿರುವ ನಂಬರ್‌ಗಳು ಅಥವಾ ಅಧಿಕೃತ ಆಪ್ ಬಳಸಿ.'
        }
      }
    ]
  },
  {
    id: 4,
    scenario: {
      en: 'You receive an SMS stating: "Dear customer, your electricity power will be disconnected tonight at 9:30 PM due to unpaid previous month bill. Call officer Ramesh at 98765XXXXX immediately."',
      kn: 'ನಿಮಗೆ SMS ಬರುತ್ತದೆ: "ಕಳೆದ ತಿಂಗಳ ಬಿಲ್ ಪಾವತಿಸದ ಕಾರಣ ಇಂದು ರಾತ್ರಿ 9:30 ಕ್ಕೆ ನಿಮ್ಮ ವಿದ್ಯುತ್ ಕಡಿತಗೊಳ್ಳಲಿದೆ. ಅಧಿಕಾರಿ ರಮೇಶ್ 98765XXXXX ಗೆ ಕರೆ ಮಾಡಿ."'
    },
    senderInfo: {
      en: 'SMS from unknown mobile number',
      kn: 'ಅಪರಿಚಿತ ಮೊಬೈಲ್ ಸಂಖ್ಯೆಯಿಂದ ಬಂದ SMS'
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Call officer Ramesh immediately and pay through the link he sends.',
          kn: 'ತಕ್ಷಣ ಅಧಿಕಾರಿ ರಮೇಶ್‌ಗೆ ಕರೆ ಮಾಡಿ ಅವರು ಕಳುಹಿಸುವ ಲಿಂಕ್ ಮೂಲಕ ಹಣ ಪಾವತಿಸುವುದು.'
        },
        isCorrect: false,
        explanation: {
          en: 'Trap! Electricity boards send official bills with consumer numbers and never send personal mobile numbers for bill payments via SMS.',
          kn: 'ಬಲೆ! ವಿದ್ಯುತ್ ಮಂಡಳಿಗಳು ವೈಯಕ್ತಿಕ ಮೊಬೈಲ್ ನಂಬರ್‌ಗಳಿಂದ ಬೆದರಿಕೆ ಸಂದೇಶ ಕಳುಹಿಸುವುದಿಲ್ಲ.'
        }
      },
      {
        id: 'b',
        text: {
          en: 'Ignore the SMS and check your actual bill status on the official electricity board app.',
          kn: 'ಸಂದೇಶ ನಿರ್ಲಕ್ಷಿಸಿ ಅಧಿಕೃತ ಆಪ್‌ನಲ್ಲಿ ನಿಮ್ಮ ನಿಜವಾದ ಬಿಲ್ ಸ್ಥಿತಿ ಪರಿಶೀಲಿಸುವುದು.'
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Power disconnection threats via personal SMS are standard fraud tactics.',
          kn: 'ಸರಿಯ십ತು! ವೈಯಕ್ತಿಕ ನಂಬರ್‌ಗಳಿಂದ ಬರುವ ವಿದ್ಯುತ್ ಕಡಿತ ಬೆದರಿಕೆಗಳು ವಂಚನೆಯಾಗಿರುತ್ತವೆ.'
        }
      }
    ]
  },
  {
    id: 5,
    scenario: {
      en: 'Someone sends you a QR code on WhatsApp and says "Scan this QR code to receive Rs. 2,000 cash prize in your UPI account right now."',
      kn: 'WhatsApp ನಲ್ಲಿ QR ಕೋಡ್ ಕಳುಹಿಸಿ "ಈ QR ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿದರೆ ನಿಮ್ಮ ಖಾತೆಗೆ ರೂ. 2,000 ಬರುತ್ತದೆ" ಎಂದು ಹೇಳುತ್ತಾರೆ.'
    },
    senderInfo: {
      en: 'WhatsApp Chat from Stranger',
      kn: 'ಅಪರಿಚಿತರ WhatsApp ಚಾಟ್'
    },
    options: [
      {
        id: 'a',
        text: {
          en: 'Scan the QR code and enter your UPI PIN to receive Rs. 2,000.',
          kn: 'ರೂ. 2,000 ಪಡೆಯಲು QR ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿ UPI PIN ನಮೂದಿಸುವುದು.'
        },
        isCorrect: false,
        explanation: {
          en: 'Danger! Scanning a QR code and entering UPI PIN will deduct money FROM your account, not add money.',
          kn: 'ಅಪಾಯ! ಕ್ಯೂಆರ್ ಕೋಡ್ ಸ್ಕಾನ್ ಮಾಡಿ PIN ಹಾಕಿದರೆ ನಿಮ್ಮ ಖಾತೆಯಿಂದ ಹಣ ಕಡಿತಗೊಳ್ಳುತ್ತದೆ.'
        }
      },
      {
        id: 'b',
        text: {
          en: 'Block and report the user. Never scan QR codes to receive money.',
          kn: 'ಬಳಕೆದಾರರನ್ನು ಬ್ಲಾಕ್ ಮಾಡಿ ವರದಿ ಮಾಡುವುದು. ಹಣ ಪಡೆಯಲು QR ಸ್ಕಾನ್ ಮಾಡದಿರುವುದು.'
        },
        isCorrect: true,
        explanation: {
          en: 'Correct! Remember: You NEVER need to enter a UPI PIN or scan a QR code to receive money.',
          kn: 'ಸರಿಯ십ತು! ನೆನಪಿಡಿ: ಹಣ ಸ್ವೀಕರಿಸಲು ಎಂದಿಗೂ QR ಸ್ಕಾನ್ ಮಾಡುವ ಅಥವಾ PIN ಹಾಕುವ ಅಗತ್ಯವಿಲ್ಲ.'
        }
      }
    ]
  }
];

export const officialResourcesData: OfficialResource[] = [
  {
    name: {
      en: 'National Cyber Crime Reporting Portal',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ಅಪರಾಧ ವರದಿ ಪೋರ್ಟಲ್'
    },
    type: 'portal',
    contact: 'cybercrime.gov.in',
    url: 'https://cybercrime.gov.in/',
    description: {
      en: 'Official Government of India portal to report financial frauds, cyber stalking, online scams, and cyber crimes.',
      kn: 'ಹಣಕಾಸು ವಂಚನೆಗಳು ಮತ್ತು ಸೈಬರ್ ಅಪರಾಧಗಳನ್ನು ವರದಿ ಮಾಡಲು ಭಾರತ ಸರ್ಕಾರದ ಅಧಿಕೃತ ಪೋರ್ಟಲ್.'
    }
  },
  {
    name: {
      en: 'National Cyber Fraud Helpline',
      kn: 'ರಾಷ್ಟ್ರೀಯ ಸೈಬರ್ ವಂಚನೆ ಸಹಾಯವಾಣಿ'
    },
    type: 'helpline',
    contact: '1930',
    url: 'tel:1930',
    description: {
      en: 'Call 1930 immediately (24x7) within the "Golden Hour" of cyber fraud to freeze fraudulent transactions and block stolen funds.',
      kn: 'ವಂಚನೆ ನಡೆದ ತಕ್ಷಣ "ಗೋಲ್ಡನ್ ಹವರ್" ನಲ್ಲಿ 1930 ಗೆ ಕರೆ ಮಾಡಿ ಹಣವನ್ನು ಮುಕ್ತಾಯಗೊಳಿಸಿ (Freeze).'
    }
  },
  {
    name: {
      en: 'RBI Kehta Hai (Digital Banking Safeguards)',
      kn: 'RBI ಕೆಹ್ತಾ ಹೈ (ಡಿಜಿಟಲ್ ಬ್ಯಾಂಕಿಂಗ್ ಭದ್ರತೆ)'
    },
    type: 'advisory',
    contact: 'rbikehtahai.rbi.org.in',
    url: 'https://rbikehtahai.rbi.org.in/',
    description: {
      en: 'Official Reserve Bank of India awareness portal detailing safe digital banking practices and customer rights.',
      kn: 'ಸುರಕ್ಷಿತ ಡಿಜಿಟಲ್ ಬ್ಯಾಂಕಿಂಗ್ ಪದ್ಧತಿಗಳ ಕುರಿತು ಭಾರತೀಯ ರಿಸರ್ವ್ ಬ್ಯಾಂಕಿನ ಜಾಗೃತಿ ತಾಣ.'
    }
  },
  {
    name: {
      en: 'Sanchar Saathi (Chakshu - Report Fraud Calls)',
      kn: 'ಸಂಚಾರ ಸಾಥಿ (ಚಕ್ಷು - ವಂಚನೆ ಕರೆಗಳ ವರದಿ)'
    },
    type: 'portal',
    contact: 'sancharsaathi.gov.in',
    url: 'https://www.sancharsaathi.gov.in/',
    description: {
      en: 'Report suspected fraud communication received over calls, WhatsApp, or SMS regarding KYC, lottery, or disconnection.',
      kn: 'KYC, ಲಾಟರಿ ಅಥವಾ ಕಡಿತದ ಹೆಸರಿನಲ್ಲಿ ಬರುವ ಶಂಕಿತ ವಂಚನೆ ಕರೆ ಮತ್ತು SMS ಗಳನ್ನು ವರದಿ ಮಾಡಿ.'
    }
  }
];

export const emergencyActionStepsData = [
  {
    step: 1,
    title: { en: 'Call 1930 Instantly', kn: 'ತಕ್ಷಣ 1930 ಗೆ ಕರೆ ಮಾಡಿ' },
    desc: {
      en: 'Dial 1930 immediately within the first 30 minutes (Golden Hour) to report the financial fraud to cyber police.',
      kn: 'ಸೈಬರ್ ಪೊಲೀಸ್ ಸಹಾಯಕ್ಕಾಗಿ ಮೊದಲ 30 ನಿಮಿಷಗಳಲ್ಲಿ (ಗೋಲ್ಡನ್ ಹವರ್) 1930 ಗೆ ಕರೆ ಮಾಡಿ ವರದಿ ಮಾಡಿ.'
    }
  },
  {
    step: 2,
    title: { en: 'Register on Cyber Crime Portal', kn: 'ಸೈಬರ್ ಕ್ರೈಮ್ ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ನೋಂದಾಯಿಸಿ' },
    desc: {
      en: 'Visit cybercrime.gov.in and log a formal complaint with transaction IDs, screenshots, and bank statements.',
      kn: 'cybercrime.gov.in ಗೆ ಭೇಟಿ ನೀಡಿ ವಹಿವಾಟು ಐಡಿಗಳು ಮತ್ತು ಸ್ಕ್ರೀನ್‌ಶಾಟ್‌ಗಳೊಂದಿಗೆ ದೂರು ದಾಖಲಿಸಿ.'
    }
  },
  {
    step: 3,
    title: { en: 'Inform Your Bank', kn: 'ನಿಮ್ಮ ಬ್ಯಾಂಕಿಗೆ ತಿಳಿಸಿ' },
    desc: {
      en: 'Call your bank customer care or use your banking app to block compromised debit cards, credit cards, or UPI IDs.',
      kn: 'ಬ್ಯಾಂಕ್ ಕಸ್ಟಮರ್ ಕೇರ್‌ಗೆ ಕರೆ ಮಾಡಿ ಅಥವಾ ಆಪ್ ಮೂಲಕ ಹ್ಯಾಕ್ ಆದ ಕಾರ್ಡ್‌ಗಳು ಮತ್ತು UPI ID ಬ್ಲಾಕ್ ಮಾಡಿ.'
    }
  },
  {
    step: 4,
    title: { en: 'Change Passwords & PINs', kn: 'ಪಾಸ್‌ವರ್ಡ್ ಮತ್ತು ಪಿನ್ ಬದಲಾಯಿಸಿ' },
    desc: {
      en: 'Immediately change your netbanking password, UPI PIN, and email passwords from a secure device.',
      kn: 'ಸುರಕ್ಷಿತ ಸಾಧನದಿಂದ ನಿಮ್ಮ ನೆಟ್‌ಬ್ಯಾಂಕಿಂಗ್ ಪಾಸ್‌ವರ್ಡ್, UPI PIN ಮತ್ತು ಇಮೇಲ್ ಪಾಸ್‌ವರ್ಡ್ ಬದಲಾಯಿಸಿ.'
    }
  }
];
