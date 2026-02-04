# Quick Start Guide

Get SymptomParadox running in 5 minutes!

## Prerequisites

- Node.js 18+ ([Download](https://nodejs.org/))
- A Gemini API key ([Get one free](https://makersuite.google.com/app/apikey))

## Installation

```bash
# 1. Clone the repository
git clone <your-repo-url>
cd symptom-paradox

# 2. Install dependencies
npm install

# 3. Set up environment variables
echo "GEMINI_API_KEY=your_api_key_here" > .env

# 4. Start the development server
npm run dev
```

Visit `http://localhost:5173` 🚀

## First Steps

1. **Try a Demo Case**
   - Click on "High Pain, Normal Tests"
   - Click "Analyze Contradiction"
   - Review the results

2. **Create Your Own Case**
   - Click "Reset"
   - Enter patient narrative
   - Add symptoms and severity
   - Enter objective findings
   - Click "Analyze Contradiction"

3. **Export a Report**
   - After analysis, click "Export Report"
   - Opens a markdown file with full analysis

## Build for Production

```bash
# Build the app
npm run build

# Preview the production build
npm run preview
```

## Deploy to Netlify

### Option 1: Netlify CLI
```bash
npm install -g netlify-cli
netlify login
netlify init
netlify env:set GEMINI_API_KEY "your_api_key_here"
netlify deploy --prod
```

### Option 2: GitHub Integration
1. Push to GitHub
2. Connect repository in Netlify dashboard
3. Add `GEMINI_API_KEY` environment variable
4. Deploy!

See [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) for detailed instructions.

## Troubleshooting

### "API key not configured"
- Make sure you created a `.env` file
- Check the API key is correct
- Restart the dev server after creating `.env`

### Build errors
```bash
rm -rf node_modules package-lock.json
npm install
npm run build
```

### Port already in use
```bash
# Kill the process on port 5173
lsof -ti:5173 | xargs kill -9
# Or use a different port
npm run dev -- --port 3000
```

## What's Next?

- Read [FEATURES.md](FEATURES.md) for all features
- Check [README.md](README.md) for detailed documentation
- Review [HACKATHON_PRESENTATION.md](HACKATHON_PRESENTATION.md) for demo tips

## Support

Questions? Check the documentation or open an issue!

Happy analyzing! 🏥
