# SymptomParadox

**Clinical Reasoning Support Tool for Gemini 3 Hackathon**

SymptomParadox is a clinician-facing decision support tool that detects and explains contradictions between a patient's subjective symptom narrative and objective clinical findings (labs, vitals, imaging summary). The goal is to provide decision support—not diagnosis—by highlighting mismatches, possible cognitive biases, and psychosomatic pattern hints in a safe, explainable way.

## 🎯 Features

- **Contradiction Detection**: Analyzes discrepancies between subjective complaints and objective findings
- **Bias Identification**: Flags potential cognitive biases (anchoring, confirmation bias, premature closure)
- **Structured Input**: Intuitive forms for subjective narratives, symptoms, timeline, and objective data
- **Explainable Results**: Detailed breakdown of contradictions with evidence from both sides
- **Next Steps Guidance**: Suggests non-diagnostic follow-up questions for clinicians
- **Demo Cases**: Pre-loaded sample cases for quick demonstration
- **Export Reports**: Generate markdown reports for clinical documentation

## 🚀 Quick Start

### Prerequisites

- Node.js 18+ and npm
- Gemini API key from Google AI Studio

### Installation

```bash
# Install dependencies
npm install
```

### Configuration

Set up your Gemini API key:

```bash
# For local development, create .env file
echo "GEMINI_API_KEY=your_api_key_here" > .env

# For Netlify deployment, set in Netlify dashboard:
# Site settings → Environment variables → Add variable
# Key: GEMINI_API_KEY
# Value: your_api_key_here
```

### Development

```bash
# Start development server
npm run dev
```

Visit `http://localhost:5173` to see the app.

### Build

```bash
# Build for production
npm run build
```

### Deploy to Netlify

#### Method 1: Netlify CLI

```bash
# Install Netlify CLI
npm install -g netlify-cli

# Login to Netlify
netlify login

# Deploy
netlify deploy --prod
```

#### Method 2: Git Integration

1. Push your code to GitHub
2. Connect your repository to Netlify
3. Configure build settings:
   - Build command: `npm run build`
   - Publish directory: `dist`
   - Functions directory: `netlify/functions`
4. Add `GEMINI_API_KEY` environment variable in Netlify dashboard

## 📖 Usage

### Manual Entry

1. Enter patient's subjective narrative and symptom severity ratings
2. Add timeline entries (onset, changes, triggers, visits)
3. Enter objective findings (exam summary, vitals, labs, imaging)
4. Click "Analyze Contradiction"
5. Review results including contradiction score, bias alerts, and suggested next steps

### Demo Cases

Click on any pre-loaded demo case to instantly populate the form with sample data:
- High Pain, Normal Tests
- Timeline Inconsistency
- Concordant Case (Low Contradiction)
- Multiple Vague Symptoms

## 🏗️ Architecture

### Tech Stack

- **Frontend**: React 18 + TypeScript + Vite
- **Styling**: Tailwind CSS
- **Backend**: Netlify Functions (serverless)
- **AI**: Google Gemini 1.5 Flash via Google Generative AI SDK
- **Deployment**: Netlify

### Project Structure

```
symptom-paradox/
├── src/
│   ├── components/        # React components
│   │   ├── Header.tsx
│   │   ├── Disclaimer.tsx
│   │   ├── DemoCaseSelector.tsx
│   │   ├── SubjectivePanel.tsx
│   │   ├── ObjectivePanel.tsx
│   │   ├── TimelinePanel.tsx
│   │   ├── AnalysisResults.tsx
│   │   ├── ContradictionScore.tsx
│   │   ├── ContradictionBreakdown.tsx
│   │   ├── BiasAlerts.tsx
│   │   ├── NextSteps.tsx
│   │   └── ExportReport.tsx
│   ├── data/
│   │   └── demoCases.ts   # Sample clinical cases
│   ├── types/
│   │   └── index.ts       # TypeScript interfaces
│   ├── App.tsx            # Main application
│   ├── main.tsx           # Entry point
│   └── index.css          # Global styles
├── netlify/
│   └── functions/
│       └── analyze.mts    # Gemini API integration
├── index.html
├── package.json
├── netlify.toml
├── vite.config.ts
└── tailwind.config.js
```

## ⚠️ Safety & Compliance

### Disclaimers

- **Not a diagnostic tool**: Provides decision support only
- **Requires clinical judgment**: All outputs must be reviewed by qualified clinicians
- **Not for emergency use**: Not suitable for acute or emergency situations
- **No PHI storage**: Demo mode uses local state only; no data persisted by default

### Ethical Considerations

- Non-judgmental language for psychosomatic patterns
- Acknowledges limitations and uncertainty
- Focuses on investigation, not diagnosis
- Encourages holistic biopsychosocial consideration

## 🧪 API

### Analyze Endpoint

**POST** `/.netlify/functions/analyze`

Request:
```json
{
  "subjectiveText": "Patient narrative...",
  "symptoms": [
    { "name": "Pain", "severity": 8 }
  ],
  "timeline": [
    { "date": "2024-01-01", "event": "Onset", "type": "onset" }
  ],
  "objectiveSummary": "Exam findings...",
  "structuredFindings": {
    "vitals": { "bp": "120/80", "hr": "72" },
    "labs": [
      { "name": "WBC", "value": "7.2", "unit": "K/uL", "reference": "4.5-11.0" }
    ],
    "imaging": "CT findings..."
  }
}
```

Response:
```json
{
  "contradictionScore": 75,
  "confidence": 85,
  "contradictionTypes": [...],
  "biasFlags": [...],
  "nextQuestions": [...],
  "psychosomaticSignals": [...],
  "explanations": [...],
  "limitations": [...]
}
```

## 🤝 Contributing

This is a hackathon project. Contributions, suggestions, and feedback are welcome!

## 📄 License

MIT License - feel free to use and modify for educational and clinical purposes.

## 🙏 Acknowledgments

- Built with Google Gemini AI
- Created for Gemini 3 Hackathon
- Inspired by the need for better clinical decision support tools

## 📞 Support

For issues or questions about this hackathon project, please open an issue on GitHub.

---

**⚠️ IMPORTANT MEDICAL DISCLAIMER**: This tool is for educational and decision support purposes only. It does not replace professional medical judgment, diagnosis, or treatment. Always consult with qualified healthcare professionals for medical decisions.
