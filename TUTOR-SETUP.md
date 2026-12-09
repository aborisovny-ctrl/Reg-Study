# REG Study embedded tutor

The GitHub Pages app remains the frontend. The separate Vercel serverless function at `api/tutor.js` calls the OpenAI Responses API. API billing is separate from ChatGPT subscriptions.

1. Create an OpenAI project API key and enable API billing. Never paste the API key into GitHub, the study app, or a chat.
2. At https://vercel.com/new import `aborisovny-ctrl/Reg-Study` from GitHub. Grant Vercel access only to this repository if possible. Use Other/no framework, default root, and no custom build command. Vercel supports the `api/` function directory.
3. In the Vercel project's Settings > Environment Variables add `OPENAI_API_KEY` (your API key) and `TUTOR_PASSWORD` (a unique random password of at least 24 characters). Mark secrets sensitive where offered. Optionally set `OPENAI_MODEL`; the default is gpt-5-mini. Deploy or redeploy to apply the environment variables.
4. Open https://aborisovny-ctrl.github.io/Reg-Study/ and refresh online. Open any flashcard, select an AI action, and enter the production Vercel URL ending in `/api/tutor`, plus the private tutor password. Press Send. Follow-up responses appear inside the app. The connection details remain in memory only until the app reloads.
5. If you get 401, check the password. 503 means server secrets are missing. API 429 indicates usage or billing limits. Make sure the production deployment is publicly reachable (the endpoint itself requires authentication). Configure API project budgets/usage alerts and rate limits; budget alerts alone may not stop spending. Use a long unique password and do not share it.

The original study progress remains in its existing browser storage. Tutor chats are separate, in-memory, per-card conversations. They are not synchronized with ChatGPT chat history and require internet access. The model does not have live web research enabled; confirm tax thresholds against authoritative sources and the CPA exam testing window. The external ChatGPT link remains a fallback. This setup is personal-use only; broader distribution requires stronger authentication and abuse controls. Deployment and live API calls must be tested after configuring the secrets.
