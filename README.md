# Manochikitsak — Premium landing and account screens

This is the expanded version of the landing page, based on the public React SPA's App.js and the supplied project report. The original landing-page wording is preserved, with added everyday-use and conversational-memory sections and the requested credit. The Login, Signup and ForgotPassword components remain in place: a new visual AuthShell surrounds them and scoped CSS styles the existing inputs, buttons and layouts. No API, credential storage, reset logic or backend code is changed. No new npm packages are required.

## Preview
Open preview/index.html. Get started opens the signup design and Sign in opens the login design. The separate HTML auth screens are design previews; their field-like displays deliberately collect no credentials. Continue to live app opens the existing Render app, where actual authentication takes place.

## Integrate
1. Back up or commit your current project.
2. Copy frontend/src from this bundle into your existing frontend/src. Replace App.js only after comparing it with your local version.
3. Keep your existing Login.js, Signup.js, ForgotPassword.js, Chat.js, Dashboard.js, About.js, App.css, and backend.
4. Run npm start from frontend. Check landing -> sign in; landing -> signup; login/signup switch; password recovery; logged-in chat/dashboard/about; logout and mobile widths.
5. Run npm run build; only push to GitHub after verifying locally. The auth CSS intentionally targets the existing components within the new shell. Since the complete current repository was not available for a build in this workspace, some original class names may require minor scoped styling adjustments.

The front-end update is not an authentication security review. Confirm account recovery verifies the account owner's identity securely before any production rollout with sensitive wellness data.

The chat and reflection examples are illustrative; no unimplemented features are presented as live.
