# DEV Orofacial Care & Implant Center — Website Version 1

A modern, responsive bilingual (English / Hindi) dental clinic website built with plain HTML, CSS and JavaScript. It is suitable for GitHub Pages and does not need a database, backend, build step or package installation.

## Included features

- Responsive layout for desktop, tablet and mobile
- English / हिंदी language selector in the top bar
- Language preference remembered in the visitor's browser
- Home, About, Treatments, Doctors, Gallery and Contact sections
- Doctor profiles:
  - Dr. Abhilash — BDS, MDS
  - Dr. Monika Suman — BDS
- Floating WhatsApp button and WhatsApp appointment enquiry form
- Click-to-call phone link
- Google Maps directions link for the clinic address
- Gallery image lightbox
- Scroll reveal effects, sticky navigation and mobile menu
- No account, payment gateway or patient database

## Clinic details configured

- WhatsApp / phone: `+91 94710 82711`
- Address: Dr. Z Ahmed Memorial Hospital, Rajopatti, Dumra Road, Sitamarhi, Bihar

## Before publishing — important checklist

1. Replace the sample stock photographs with actual clinic, doctor and treatment-area photographs. The images currently used are illustrative and are not verified photos of the clinic.
2. Confirm the actual list of services with the clinic. The treatment cards are a suggested sample list.
3. Confirm the exact hospital/clinic address spelling and pin location.
4. Add clinic timings after the clinic confirms them.
5. Confirm the doctors' preferred profile descriptions. Only the names and qualifications supplied by the clinic have been shown.

## Edit contact details

Open `script.js` and update the `SITE_CONFIG` object:

```js
const SITE_CONFIG = {
  whatsappNumber: "919471082711", // country code + number, digits only
  phoneDisplay: "+91 94710 82711",
  phoneLink: "+919471082711"
};
```

## Deploy on GitHub Pages

1. Upload `index.html`, `styles.css`, `script.js` and `README.md` to the repository root.
2. Open **Settings → Pages**.
3. Under **Build and deployment**, choose **Deploy from a branch**.
4. Select branch `main` and folder `/ (root)`, then save if there are pending changes.
5. Wait for the Pages workflow to finish. Open the URL shown in the Pages settings.

## Project structure

```text
dev-orofacial-care/
├── index.html
├── styles.css
├── script.js
└── README.md
```

## Appointment form behaviour

The form is front-end only. It opens WhatsApp with a prepared enquiry message; the visitor must review and press **Send**. It does not store appointments or medical records on a server.
