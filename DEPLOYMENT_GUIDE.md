# Deployment Guide for SymptomParadox

## Prerequisites

1. **Gemini API Key**
   - Visit [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Create a new API key
   - Keep it secure - you'll need it for deployment

2. **GitHub Account** (for Git-based deployment)
   - Or Netlify CLI for direct deployment

## Option 1: Deploy via Netlify Dashboard (Recommended)

### Step 1: Push to GitHub

```bash
# Initialize git if not already done
git init
git add .
git commit -m "Initial commit: SymptomParadox app"

# Create a new repository on GitHub, then:
git remote add origin https://github.com/yourusername/symptom-paradox.git
git branch -M main
git push -u origin main
```

### Step 2: Connect to Netlify

1. Go to [Netlify](https://app.netlify.com)
2. Click "Add new site" → "Import an existing project"
3. Choose "Deploy with GitHub"
4. Select your repository
5. Configure build settings:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
   - **Functions directory**: `netlify/functions`
6. Click "Deploy site"

### Step 3: Add Environment Variable

1. Go to Site settings → Environment variables
2. Click "Add a variable"
3. Add:
   - **Key**: `GEMINI_API_KEY`
   - **Value**: Your Gemini API key
4. Click "Create variable"

### Step 4: Redeploy

1. Go to Deploys tab
2. Click "Trigger deploy" → "Deploy site"
3. Wait for deployment to complete
4. Visit your site URL!

## Option 2: Deploy via Netlify CLI

### Step 1: Install Netlify CLI

```bash
npm install -g netlify-cli
```

### Step 2: Login to Netlify

```bash
netlify login
```

This will open a browser window for authentication.

### Step 3: Initialize Netlify Site

```bash
# From your project directory
netlify init
```

Follow the prompts:
- Create & configure a new site
- Choose your team
- Site name (or leave blank for random)
- Build command: `npm run build`
- Publish directory: `dist`
- Functions directory: `netlify/functions`

### Step 4: Set Environment Variable

```bash
netlify env:set GEMINI_API_KEY "your_api_key_here"
```

### Step 5: Deploy

```bash
# Deploy to production
netlify deploy --prod
```

Or for a draft deployment first:

```bash
# Deploy draft
netlify deploy

# If looks good, deploy to production
netlify deploy --prod
```

## Option 3: Deploy with One Command (After Initial Setup)

Once you've set up the site and environment variable:

```bash
npm run build && netlify deploy --prod
```

## Verify Deployment

After deployment, test the following:

1. **Homepage loads**: Visit your site URL
2. **Demo cases work**: Click a demo case and verify it loads data
3. **Analysis works**: Click "Analyze Contradiction" and check for results
4. **No console errors**: Open browser DevTools and check console

## Troubleshooting

### "API key not configured" Error

- Ensure `GEMINI_API_KEY` is set in Netlify environment variables
- Redeploy after adding the variable
- Check spelling: it's `GEMINI_API_KEY` (all caps, underscores)

### Function Timeout

- Gemini API calls may take a few seconds
- Netlify free tier has 10-second function timeout
- For production, consider Netlify Pro for longer timeouts

### Build Fails

```bash
# Clear node_modules and reinstall
rm -rf node_modules package-lock.json
npm install
npm run build
```

### TypeScript Errors

```bash
# Check for TypeScript errors locally
npm run build

# If errors, fix them before deploying
```

## Custom Domain (Optional)

1. Go to Site settings → Domain management
2. Add custom domain
3. Follow DNS configuration instructions
4. Wait for SSL certificate (automatic, may take a few minutes)

## Environment Variables Reference

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | Yes | Your Google Gemini API key |

## Continuous Deployment

Once connected to GitHub, Netlify automatically:
- Deploys on every push to `main` branch
- Creates deploy previews for pull requests
- Rolls back on command if needed

## Monitoring

- **Netlify Dashboard**: View deploy logs, function logs, and analytics
- **Function Logs**: Site settings → Functions → View logs
- **Analytics**: Available on Netlify Pro plan

## Security Notes

1. **Never commit API keys** - Always use environment variables
2. **API key in Netlify only** - Keys are secure and not exposed to client
3. **Rate limiting**: Monitor Gemini API usage in Google AI Studio
4. **CORS**: Netlify Functions handle CORS automatically

## Cost Considerations

- **Netlify**: Free tier includes 100GB bandwidth, 300 build minutes
- **Gemini API**: Check current pricing at [Google AI Pricing](https://ai.google.dev/pricing)
- **Monitor usage**: Both Netlify and Gemini dashboards show usage

## Next Steps

1. Test thoroughly with demo cases
2. Share your deployment URL
3. Gather feedback from clinicians
4. Iterate and improve based on real-world testing

## Support

For deployment issues:
- [Netlify Documentation](https://docs.netlify.com)
- [Netlify Community](https://answers.netlify.com)
- [Google AI Studio Help](https://ai.google.dev/docs)

Happy deploying! 🚀
