# Movilvet AI assistant

An assistant for Movilvet, a vet clinic in Costa Urbana Shopping. It answers by chat and by voice call, also when the clinic is closed. It books consultations and vaccines, takes stock questions (a harness, a bag of food) for the team to answer, explains what to do in an emergency and passes the conversation to a person. On the right, the clinic follows everything live in a panel and can take over.

Live demo: https://agente-movilvet.vercel.app

It starts from [agent-demo](https://github.com/lucasscognamiglio9/agent-demo) with the same stack. Only the brand (`components/marca.tsx`, `app/globals.css`, `lib/sitio.ts`) and the business data (`negocio/negocio.ts`, `negocio/catalogo/veterinaria.ts`) change. The `variante-verde` and `variante-oscura` branches try a green look and a dark one.

## Run

```bash
pnpm install
cp .env.example .env.local   # GOOGLE_GENERATIVE_AI_API_KEY and AI_GATEWAY_API_KEY
pnpm dev
```

The chat uses a Gemini API key ([free in AI Studio](https://aistudio.google.com/apikey)). The voice uses [Vercel AI Gateway](https://vercel.com/docs/ai-gateway), which issues one-time tokens.

## How it works

- Next.js 16, React 19, Tailwind 4.
- Chat: AI SDK 7 (`useChat`) with `gemini-3.5-flash`, falling back to `gemini-2.5-flash` through AI Gateway.
- Voice: `experimental_useRealtime` with `spacexai/grok-voice-3.0`. The server only trades the Gateway key for a one-time token (`/api/voz/token`). Audio goes straight from the browser to the Gateway.
- Tools are defined once (`negocio/herramientas.ts`) and shared by chat and voice. They run against the business state in the browser, so the phone and the panel see the same booking at the same moment.
