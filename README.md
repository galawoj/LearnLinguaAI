# Content of Project

- [General info](#general-info)
- [Technologies](#technologies)
- [Features](#features)
- [Setup](#setup)

## General info

Welcome to the LearnLingua AI!<br> This application is a modern language learning app designed with Polish users in mind, using artificial intelligence to help you quickly and effectively master the English language.

## Technologies

<ul>
<li>React 18.2.0</li>
<li>TypeScript 5.2.2</li>
<li>Vite 5.2.0</li>
<li>Express 4.19.2</li>
<li>Node.js</li>
<li>Axios 1.7.2</li>
<li>Material UI 16.4.5</li>
<li>Sass 1.77.2</li>
</ul>

## Features

#### Personalized Learning

<ul>
<li>
<b>Tailored Texts:</b> Choose your proficiency level and a topic, and the app generates texts specifically designed to suit your learning needs.
</li>

</ul>

#### Vocabulary Building:

<ul>
<li><b>Instant Translations:</b> Click on unfamiliar words to see their translations into Polish, helping you understand the context without interrupting your reading flow.</li>
<li><b>Personal Dictionary:</b> Add translated words to your personal dictionary for easy review and practice, ensuring that you retain new vocabulary effectively.</li>
</ul>

#### Continuous Learning:

<ul>
<li><b>Contextual Learning:</b> The app continues the previous text by incorporating words you found unfamiliar, reinforcing your understanding and retention of new vocabulary.</li>

</ul>

#### Technology Stack:

<ul>
<li>Utilization of ChatGPT from OpenAI for text generation and word translations</li>
</ul>

## Setup

To run this project, enter the webside <b>https://galawoj.github.io/LearnLinguaAI_build/</b> or clone my repository:

```
git clone https://github.com/galawoj/LearnLinguaAI.git
```

### Starting Backend

Create `server/.env` (see `server/.env.example`):

```
API_KEY=sk-your-openai-api-key
PORT=3000
```

```
$ cd ../LearnLinguaAI/server
$ npm install
$ npm run dev
```

### Starting Frontend

```
$ cd ../LearnLinguaAI/client
$ npm install
$ npm run dev
```

In development the frontend sends requests to `/api`, which Vite proxies to `http://localhost:3000`.

### Production build

The production backend URL is set in `client/.env.production` (`VITE_API_URL`).

```
$ cd client
$ npm run build
```

Upload the contents of `client/dist` to the `LearnLinguaAI_build` repository (GitHub Pages).
