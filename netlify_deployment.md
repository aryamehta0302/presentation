# Deploying DEZAI Club & Labs on Netlify

Since your project is built with Next.js 15 and is already hosted on GitHub, deploying it to Netlify is incredibly fast and automated. Netlify has native support for Next.js out-of-the-box.

Here is the step-by-step guide to get your presentation website live:

## Method 1: Continuous Deployment via GitHub (Recommended)

This is the best method because every time you push new code to your GitHub repository, Netlify will automatically rebuild and deploy the updates.

### Step 1: Log in to Netlify
1. Go to [Netlify.com](https://www.netlify.com/).
2. Click **Log In** and choose to authenticate with **GitHub** (this makes it easier to link your repositories).

### Step 2: Import Your Repository
1. On your Netlify Team Dashboard, click the **"Add new site"** button and select **"Import an existing project"**.
2. Under "Connect to Git provider", select **GitHub**.
3. Authorize Netlify to access your GitHub repositories. You can choose to give it access to all repositories or just select the `presentation` repository.
4. Search for and select your repository: `aryamehta0302/presentation`.

### Step 3: Configure Build Settings
Netlify will automatically detect that this is a Next.js project and pre-fill the build settings for you. Verify that they look like this:

- **Base directory**: `dezai-web` *(CRITICAL: Since your Next.js app is inside the `dezai-web` folder and not the root directory of the repo, you MUST set the base directory to `dezai-web`)*.
- **Build command**: `npm run build`
- **Publish directory**: `.next`

### Step 4: Deploy
1. Click the **"Deploy site"** button.
2. Netlify will begin building your project. This usually takes about 1-2 minutes.
3. Once the build finishes, you will be given a live URL (e.g., `https://your-site-name.netlify.app`).

### Step 5: Custom Domain (Optional)
1. Go to your Site Settings > **Domain Management**.
2. Click **"Add custom domain"** to attach your own domain (e.g., `dezaiclub.com`).

---

## Method 2: Manual Deployment via Netlify CLI (For Terminal Users)

If you prefer deploying directly from your laptop without linking GitHub:

1. Open your terminal in the `dezai-web` directory.
2. Install the Netlify CLI globally:
   ```bash
   npm install netlify-cli -g
   ```
3. Run the deployment command:
   ```bash
   netlify deploy
   ```
4. Follow the prompts:
   - Authenticate your browser.
   - Choose "Create & configure a new site".
   - Set the build folder to `.next` (or leave blank if it auto-detects Next.js).
5. Once you test the draft URL and confirm it looks good, run the production deploy:
   ```bash
   netlify deploy --prod
   ```
