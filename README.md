# Smoke — Web Game Storefront

A lightweight, Steam-style web game launcher with Auth0 login support.

## Deploying to GitHub Pages

1. Push this repository to GitHub.
2. Go to **Settings → Pages** in your repository.
3. Under **Build and deployment**, select **Deploy from a branch** and choose `main` (`/ (root)`).
4. Once live, copy your GitHub Pages URL (e.g. `https://<username>.github.io/<repo-name>/`).

## Auth0 Setup

In your Auth0 Application settings, add your GitHub Pages URL to:
- **Allowed Callback URLs**
- **Allowed Logout URLs**
- **Allowed Web Origins**

Then set your `domain` and `clientId` in `app.js`.
