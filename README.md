# SocialMedia AI

A mobile-friendly social media content studio prototype for small businesses.

## Included in this version
- Responsive dashboard for mobile and desktop
- Business details, category, platform, audience, language and tone settings
- Editable caption drafts generated from built-in templates
- Category-based starter hashtags and call-to-action text
- Copy and download caption text
- Save, reopen and delete drafts (up to 50) in the current browser
- Editable seven-day content planner with completion tracking
- Export weekly plan as a text file
- PWA manifest, app icon and service-worker offline shell
- Install App button for supported browsers after HTTPS deployment

## Important limitations
This version is **not a live generative AI service**. Caption text and weekly ideas use local templates. There is no AI API, user account, cloud database, cross-device sync, team/client workspace, image generation, social network publishing, or analytics integration. Drafts and planner data remain in the current browser's local storage and can be lost if browser site data is cleared.

The install prompt and service-worker features require a secure HTTPS deployment and depend on browser support. Deployment is intentionally postponed until the project owner requests it.

## Run locally
```bash
npm install
npm run dev
```

## Production build
```bash
npm run build
npm run preview
```

## Project stack
- React 18
- Vite 6
- Lucide React icons
- Browser localStorage for local drafts and planner data
