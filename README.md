# A-Plus Mobiles

[Live website](https://aplus-mobiles.tirunelvelis.workers.dev/) · [Cloudflare dashboard](https://dash.cloudflare.com/)

The Next.js shop runs on the **aplus-mobiles** Cloudflare Worker. Redeploying to that Worker in the same account keeps the same URL, including the link in Google Business Profile. Leave the Worker name and account subdomain unchanged.

Use the admin dashboard for phone listings, prices and photos. Those edits go to Supabase and need no deployment. For code changes, follow the steps below. No ChatGPT subscription is required.

## Manual deployment on Windows

### 1. Open the project

In VS Code, open the project folder and select **Terminal → New Terminal**. These commands use PowerShell. On the shop developer's current computer, the folder is

```powershell
cd "$HOME\Downloads\aplus_web"
```

On a new computer, install Git and Node.js 24 with npm, then run these commands instead.

```powershell
git clone https://github.com/Abubaker0426/aplus_web.git
cd aplus_web
npm.cmd ci
```

Run `npm.cmd ci` again if the lockfile changes. The existing production Worker already has its settings. See [CLOUDFLARE.md](CLOUDFLARE.md) for private configuration and local database setup. Keep passwords, connection strings and local environment files out of Git.

### 2. Check the code you will publish

```powershell
git status -sb
git log -1 --oneline
```

Manual deployment builds the files on this computer, including unsaved-to-Git changes. Save your editor files first. If the working tree is clean and the latest changes are on GitHub, run

```powershell
git switch main
git pull --ff-only origin main
```

If you made changes locally, review them before pushing. For example, to publish a homepage edit on main, use the following commands, replacing the path with your changed files.

```powershell
git add -- app/page.tsx
git diff --cached
git commit -m "Update homepage"
git push origin main
```

### 3. Check Cloudflare login

```powershell
npx.cmd wrangler whoami
```

If signed out, run `npx.cmd wrangler login`, approve the login in your browser and run `whoami` through Wrangler again. Confirm the account owns **aplus-mobiles**. If you have multiple accounts, select the correct one for this terminal session with `$env:CLOUDFLARE_ACCOUNT_ID = "YOUR_ACCOUNT_ID"`, replacing the placeholder with the account ID from Wrangler.

### 4. Test and deploy

```powershell
npx.cmd tsc --noEmit --incremental false
```

Stop if you see errors. The production build skips type checking, so this separate check matters. Once it passes, run

```powershell
npm.cmd run deploy
```

This runs the OpenNext build, clears local environment values from the generated Worker module with `scripts/worker-env.mjs`, then deploys to Cloudflare. Keep the terminal open until it prints the live URL and version ID. Avoid running Wrangler directly against an unfinished build.

### 5. Verify the release

- Open the [homepage](https://aplus-mobiles.tirunelvelis.workers.dev/) and check the change in a private window.
- Check [Pre-Loved Mobiles](https://aplus-mobiles.tirunelvelis.workers.dev/pre-loved) for inventory and photos, and the [shop gallery](https://aplus-mobiles.tirunelvelis.workers.dev/about#shop-gallery).
- Check [sitemap.xml](https://aplus-mobiles.tirunelvelis.workers.dev/sitemap.xml) and [robots.txt](https://aplus-mobiles.tirunelvelis.workers.dev/robots.txt).
- In Cloudflare, open **Workers & Pages → aplus-mobiles → Deployments** and compare the active version with the terminal output.

If a release breaks the site, use **Deployments** to roll back to the last working version. A Worker rollback does not undo Supabase data changes.

## Optional automatic deployment from GitHub

Use this only after you want every push to main to publish automatically. A GitHub push alone does not deploy the manual setup.

1. Open **Workers & Pages → aplus-mobiles → Settings → Builds → Connect**. Select the existing Worker to keep its address.
2. Authorise the GitHub repository **Abubaker0426/aplus_web** and choose **main** as the production branch.
3. Use the repository root, Node 24 and the following commands.

| Setting | Value |
| --- | --- |
| Build command | `npx tsc --noEmit --incremental false && npm run build:worker` |
| Deploy command | `npx opennextjs-cloudflare deploy` |

4. Keep the existing Hyperdrive binding and runtime secrets. Do not paste database credentials into build commands.
5. Save, check the first build log and repeat the release checks above. After a successful connection, push reviewed changes to main and monitor Builds instead of deploying twice.

[Cloudflare Workers Builds guide](https://developers.cloudflare.com/workers/ci-cd/builds/)
