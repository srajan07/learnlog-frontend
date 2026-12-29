[README-frontend.md](https://github.com/user-attachments/files/36974971/README-frontend.md)

# LearnLog --- Frontend

A learning-journal web application for documenting what you learn,
tracking your progress, and sharing learning updates with a community.

> **Frontend repository:**
> https://github.com/srajan07/learnlog-frontend\
> **Backend repository:** https://github.com/srajan07/Learnlog

## Overview

LearnLog provides a place to record your learning journey and follow
your progress over time. The frontend is built with React and
communicates with the LearnLog backend through API requests.

## Features

-   User registration and login
-   Authenticated user experience
-   Personal profile and learning dashboard
-   Create, view, and manage learning/community posts
-   Interact with community content
-   Responsive interface styled with Tailwind CSS

*Feature availability depends on the connected backend and current
deployment configuration.*

## Screenshots

Add your actual application screenshots to `docs/screenshots/` using the
filenames below. The image references are ready; replace or rename them
if your screenshot filenames differ.

### Home page

![LearnLog home page](docs/screenshots/home.png)

### Login

![LearnLog login page](docs/screenshots/login.png)

### Dashboard

![LearnLog dashboard](docs/screenshots/dashboard.png)

### Learning journey

![LearnLog learning journey](docs/screenshots/learning-journey.png)

### Community

![LearnLog community page](docs/screenshots/community.png)

### Profile

![LearnLog profile page](docs/screenshots/profile.png)

## Tech stack

-   **React 19** --- UI
-   **Vite** --- development server and build tooling
-   **React Router** --- client-side routing
-   **Axios** --- API communication
-   **Tailwind CSS** --- styling

## Run locally

### 1. Clone the repository

``` bash
git clone https://github.com/srajan07/learnlog-frontend.git
cd learnlog-frontend
```

### 2. Install dependencies

``` bash
npm install
```

### 3. Configure the backend API

Create a `.env` file in the frontend root and set the API environment
variable expected by the project. Check the existing API configuration
in the source code for the exact variable name and URL format. Do not
commit real credentials or private environment values.

### 4. Start the development server

``` bash
npm run dev
```

Open the local URL printed by Vite in your terminal.

## Production build

``` bash
npm run build
```

To preview the production build locally:

``` bash
npm run preview
```

## Project structure

The exact folder structure may evolve, but the main areas are:

-   `src/` --- application source
-   `public/` --- static assets
-   `package.json` --- scripts and dependencies
-   `vite.config.*` --- Vite configuration

## Deployment

The frontend is intended to be deployed on Vercel. Configure the
production API URL using the environment variable name used by the
source code, then deploy the `main` branch.

The backend is maintained separately in the [LearnLog backend
repository](https://github.com/srajan07/Learnlog).

## Contributing

1.  Fork the repository.
2.  Create a feature branch.
3.  Make and test your changes.
4.  Open a pull request with a clear description.

## License

No license has been specified yet. All rights remain with the repository
owner unless a license is added.
