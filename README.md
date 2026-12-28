# DEV Orofacial Care & Implant Center — Website Version 1

A responsive, static dental clinic website built with plain HTML, CSS and JavaScript. It is suitable for GitHub Pages hosting and does not require a database or backend.

## Included sections

- Home / hero
- About Clinic
- Treatments
- Doctor Profile
- Gallery with image lightbox
- Contact Us
- WhatsApp floating button
- Appointment enquiry form that prepares a WhatsApp message

## Before sharing with the clinic or publishing

Open `script.js` and update the `SITE_CONFIG` object near the top:

```js
const SITE_CONFIG = {
  whatsappNumber: "919876543210", // country code + number, digits only
  phoneDisplay: "+91 98765 43210",
  phoneLink: "+919876543210",
  email: "clinic@example.com"
};
```

Also update these placeholders in `index.html`:

- `Dr. [Doctor's Full Name]`
- `[BDS / MDS] · [Specialization]`
- Doctor introduction / experience
- `[Clinic Address, City, State, PIN]`
- `[Days and timings]`
- Sample treatment list, if the clinic offers different services
- Sample dental/clinic photos with real clinic and doctor photos
- Clinic email and phone details if you prefer to keep those directly in the HTML

**Important:** The treatment content, doctor profile, timings, address and photos are sample content for the design preview. Confirm all details with the clinic before the public launch. Remote sample images and Google Fonts require an internet connection.

## Run locally

You can open `index.html` directly in a browser. For a local development server, run:

```bash
python -m http.server 8000
```

Then open `http://localhost:8000`.

## Deploy on GitHub Pages

1. Create a new GitHub repository, for example `dev-orofacial-care`.
2. Upload `index.html`, `styles.css`, `script.js`, the `assets` folder and this README to the repository root.
3. Open the repository's **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select branch `main` and folder `/ (root)`, then save.
6. GitHub Pages will provide the live website URL after deployment.

No build command is needed. This project is plain static HTML/CSS/JS.

## Appointment form behaviour

The appointment form validates the visitor's basic details and opens WhatsApp with a pre-filled enquiry. The visitor must review and press **Send** in WhatsApp. The form does not store submissions in a database and does not automatically confirm an appointment.
