# SymptomParadox - Feature Documentation

## Overview

SymptomParadox is a comprehensive clinical decision support tool that helps clinicians identify and investigate contradictions between subjective patient reports and objective clinical findings.

## Core Features

### 1. **Subjective Data Entry**

#### Patient Narrative
- Free-text input for patient's chief complaint and history
- Character counter for documentation tracking
- Large text area for detailed descriptions

#### Symptom Severity Ratings
- Visual slider interface (1-10 scale)
- Pre-defined common symptoms (Pain, Fatigue, Nausea, Headache, Dizziness, etc.)
- Custom symptom entry capability
- Quick-add buttons for common symptoms
- Real-time severity adjustments
- Visual feedback with color-coded severity indicators

#### Features:
- Add custom symptoms beyond preset list
- Remove symptoms easily
- Adjust severity with interactive sliders
- Disabled state for already-added symptoms

### 2. **Timeline Builder**

#### Event Types
- **Symptom Onset** 🔴: Initial appearance of symptoms
- **Status Change** 📊: Worsening or improvement events
- **Trigger/Event** ⚡: External factors that triggered or affected symptoms
- **Clinical Visit** 🏥: Prior medical consultations

#### Functionality:
- Date picker for precise timeline tracking
- Event type categorization
- Free-text event descriptions
- Automatic chronological sorting
- Visual icon-based event display
- Quick entry with keyboard shortcuts (Enter key)
- Remove events easily

### 3. **Objective Findings Panel**

#### Clinical Exam Summary
- Free-text area for physical examination findings
- Patient appearance and behavior notes
- Structured clinical observation documentation

#### Vital Signs
- Blood Pressure (BP)
- Heart Rate (HR)
- Temperature (Temp)
- Respiratory Rate (RR)
- Oxygen Saturation (O2 Sat)
- Grid layout for easy entry

#### Laboratory Results
- Dynamic lab entry (add/remove)
- Structured fields:
  - Test name
  - Value
  - Unit
  - Reference range
- Support for multiple lab results
- Visual organization in cards

#### Imaging Summary
- Free-text area for imaging findings
- Support for X-ray, CT, MRI, ultrasound summaries

### 4. **AI-Powered Analysis**

#### Contradiction Score (0-100)
- **Low (0-29)**: Good alignment between subjective and objective
- **Moderate (30-59)**: Some inconsistencies detected
- **High (60-100)**: Significant discrepancies

#### Visual Indicators
- Color-coded score (green/yellow/red)
- Progress bar visualization
- Confidence level display
- Interpretive text explanations

### 5. **Contradiction Breakdown**

#### Detailed Analysis
- Specific contradiction types identified
- Severity rating (low/medium/high)
- Detailed descriptions of each contradiction

#### Evidence Display
- **Subjective Evidence**: Quotes from patient narrative
- **Objective Evidence**: Relevant clinical findings
- Side-by-side comparison view
- Color-coded evidence panels

#### Common Contradiction Types Detected:
- Severity-Finding Mismatch
- Timeline Inconsistency
- Functional Impact vs Exam Discordance
- Pain Description vs Physical Findings
- Symptom Constellation Mismatch

### 6. **Cognitive Bias Alerts**

#### Bias Types Detected:
- **Anchoring Bias** ⚓: Over-reliance on first impression
- **Confirmation Bias** 🔍: Seeking evidence that confirms hypothesis
- **Premature Closure** ⏩: Stopping investigation too early
- **Availability Bias** 💭: Recent cases influencing judgment
- **Diagnostic Momentum** 🎯: Following previous diagnoses without question
- **Search Satisfying** ✓: Stopping after finding first explanation

#### For Each Bias:
- Clear description of the bias
- Why it might be present in this case
- Actionable suggestions to mitigate
- Visual icon identification

### 7. **Next Steps Guidance**

#### Suggested Questions
- Non-diagnostic follow-up questions
- Numbered list for easy reference
- Focused on clarifying inconsistencies
- Exploration-oriented rather than diagnostic

#### Psychosomatic Pattern Signals
- Non-judgmental language
- Respectful observations
- Biopsychosocial considerations
- Disclaimer about holistic care
- Common patterns:
  - Multiple vague symptoms
  - Extensive normal workup
  - Stress factor mentions
  - Functional symptoms without organic findings

#### Key Insights
- Explainable AI reasoning
- "Why this was flagged" explanations
- Clinical relevance notes
- Context-aware observations

### 8. **Demo Cases**

Pre-loaded clinical scenarios for demonstration:

1. **High Pain, Normal Tests**
   - Severe pain (9/10) with all normal findings
   - Expected contradiction score: ~75
   - Demonstrates severity-finding mismatch

2. **Timeline Inconsistency**
   - 2-day ankle injury with minimal objective findings
   - Expected contradiction score: ~62
   - Shows timeline vs physical exam discordance

3. **Concordant Case (Low Contradiction)**
   - Moderate back pain with matching physical findings
   - Expected contradiction score: ~15
   - Example of appropriate subjective-objective alignment

4. **Multiple Vague Symptoms**
   - Non-specific symptom constellation
   - All normal workup
   - Expected contradiction score: ~68
   - Illustrates psychosomatic pattern signals

### 9. **Export & Documentation**

#### Markdown Report Export
- Complete analysis summary
- All contradictions with evidence
- Bias alerts and suggestions
- Next steps and questions
- Input data summary
- Timestamp
- Professional formatting

#### Report Sections:
- Header with disclaimer
- Contradiction score and confidence
- Detailed contradiction analysis
- Cognitive bias alerts
- Suggested next questions
- Psychosomatic signals (if any)
- Key insights
- Analysis limitations
- Input summary

### 10. **Safety Features**

#### Disclaimers
- Prominent warning banner on every page
- Clear "not a diagnostic tool" language
- Encouragement of clinical judgment
- "Not for emergency use" notice

#### Limitations Display
- Analysis confidence levels
- Insufficient data warnings
- Uncertainty acknowledgment
- Explicit limitation lists

#### Non-diagnostic Language
- No diagnosis suggestions
- No treatment recommendations
- No medication advice
- Focus on investigation and questions

### 11. **User Interface**

#### Design Principles
- Clean clinical aesthetic
- Professional medical context
- Color-coded clinical information
- Intuitive card-based layout
- Responsive design (mobile/tablet/desktop)

#### Color Scheme
- Clinical blue theme
- Green for positive/low risk
- Yellow for caution/moderate
- Red for attention/high
- Teal for psychosomatic considerations
- Purple for cognitive bias alerts

#### Accessibility
- High contrast text
- Clear visual hierarchy
- Icon-supported text
- Keyboard navigation support
- Mobile-responsive layouts

### 12. **Technical Features**

#### Frontend
- React 18 with TypeScript
- Vite for fast development and building
- Tailwind CSS for styling
- Component-based architecture
- Type-safe development

#### Backend
- Netlify Functions (serverless)
- Google Gemini 1.5 Flash integration
- Secure API key management
- Error handling and fallbacks
- JSON-based API responses

#### Deployment
- Netlify-optimized configuration
- Automatic HTTPS
- CDN distribution
- Function hosting
- Environment variable management

## Workflow

1. **Input Phase**
   - Enter subjective narrative
   - Rate symptom severities
   - Build timeline
   - Enter objective findings
   - Add vitals, labs, imaging

2. **Analysis Phase**
   - Click "Analyze Contradiction"
   - Gemini AI processes data
   - Generates contradiction analysis
   - Identifies bias patterns
   - Suggests next steps

3. **Review Phase**
   - Review contradiction score
   - Examine specific contradictions
   - Consider bias alerts
   - Review suggested questions
   - Note psychosomatic signals

4. **Action Phase**
   - Export report for documentation
   - Use insights in clinical workflow
   - Follow up with suggested questions
   - Apply clinical judgment

## Use Cases

### Primary Use Case
- **Clinical Reasoning Support**: Help clinicians identify when subjective complaints don't match objective findings

### Secondary Use Cases
- **Medical Education**: Teaching about cognitive biases
- **Quality Assurance**: Reviewing clinical assessments
- **Documentation Support**: Generating structured notes
- **Differential Diagnosis**: Considering psychosomatic factors

## Limitations

### What SymptomParadox Does NOT Do
- ❌ Diagnose conditions
- ❌ Prescribe medications
- ❌ Replace clinical judgment
- ❌ Provide treatment plans
- ❌ Store patient data (demo mode)
- ❌ Handle PHI/HIPAA compliance in demo
- ❌ Work for emergency situations

### What SymptomParadox DOES Do
- ✅ Identify contradictions
- ✅ Suggest areas for investigation
- ✅ Flag cognitive biases
- ✅ Provide explainable insights
- ✅ Support clinical reasoning
- ✅ Generate documentation
- ✅ Encourage holistic thinking

## Future Enhancement Opportunities

- Redaction helper for removing patient identifiers
- "What changed?" comparison mode between visits
- Multi-language support (Indonesian/English)
- Integration with EHR systems
- Advanced pattern recognition
- Historical trend analysis
- Peer review features
- Continuing medical education (CME) module

## Technical Architecture

```
┌─────────────────┐
│   React Frontend│
│   (User Input)  │
└────────┬────────┘
         │
         │ POST /api/analyze
         ▼
┌─────────────────┐
│ Netlify Function│
│  (analyze.mts)  │
└────────┬────────┘
         │
         │ API Call
         ▼
┌─────────────────┐
│  Gemini 1.5 API │
│  (AI Analysis)  │
└────────┬────────┘
         │
         │ JSON Response
         ▼
┌─────────────────┐
│  Results Display│
│   (React UI)    │
└─────────────────┘
```

## Security Considerations

- API keys stored securely in Netlify environment variables
- No client-side API key exposure
- No PHI storage in demo mode
- HTTPS-only communication
- Input sanitization
- Rate limiting considerations

## Performance

- Fast build times with Vite
- Optimized bundle sizes (< 55KB gzipped)
- Serverless functions for scalability
- CDN-delivered static assets
- Quick AI response times (typically 2-5 seconds)

---

**For more information, see:**
- [README.md](README.md) - Setup and overview
- [DEPLOYMENT_GUIDE.md](DEPLOYMENT_GUIDE.md) - Deployment instructions
