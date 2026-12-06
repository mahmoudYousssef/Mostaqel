# Mostaqel

A freelance marketplace where clients post projects and freelancers send proposals, chat and get paid. This repo is the Next.js frontend. The API is in [mostaqelCloneBackEnd](https://github.com/mahmoudYousssef/mostaqelCloneBackEnd).

Built as the ITI graduation project by a team. My part: payments (Stripe and PayPal) and parts of the frontend and backend.

There is no live demo hosted right now.

## Features

- Sign up and log in with email or Google (NextAuth.js and JWT)
- Freelancer and client areas: projects, proposals, portfolio, account pages
- Real-time messaging and notifications (Socket.IO, Pusher, Ably)
- Payments with Stripe and PayPal
- Arabic and English with RTL support (i18next)
- Forms with validation (Formik, React Hook Form, Yup)

## Tech stack

Next.js 14, React, NextAuth.js, Tailwind CSS, Material UI, NextUI, Bootstrap, Framer Motion, Axios, i18next, Stripe, PayPal, Socket.IO, Pusher, Ably.

## Run locally

You need Node.js 18 or newer and the backend running (see its README).

```bash
git clone https://github.com/mahmoudYousssef/Mostaqel.git
cd Mostaqel
npm install
```

Create `.env.local`:

```env
BASE_URL=http://localhost:3344
NEXT_PUBLIC_API_URL=http://localhost:3344
NEXTAUTH_URL=http://localhost:3000
JWT_SECRET=your_jwt_secret
AUTH_GOOGLE_ID=your_google_client_id
AUTH_GOOGLE_SECRET=your_google_client_secret
NEXT_PUBLIC_STRIPE_PUBLISHABLE_KEY=your_stripe_publishable_key
NEXT_PUBLIC_PAYPAL_CLIENT_ID=your_paypal_client_id
NEXT_PUBLIC_ABLY_API_KEY=your_ably_key
NEXT_PUBLIC_PUSHER_CLUSTER=your_pusher_cluster
```

`BASE_URL` and `NEXT_PUBLIC_API_URL` should point to the running backend. JWT_SECRET must match the backend.

```bash
npm run dev
```

Open http://localhost:3000. Other scripts: `npm run build`, `npm start`, `npm run lint`.

## Folder structure

```
src/app/
  login, register, session   authentication
  account, portifolio        profile and portfolio
  freelancers, project, myProjects   browsing and managing work
  messages, chat             messaging
  payment                    Stripe and PayPal flows
  api, actions, middelware   route handlers and server code
  components, context, hooks shared UI and state
public/locales/ar, en        translations
```
