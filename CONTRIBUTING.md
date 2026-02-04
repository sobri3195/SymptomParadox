# Contributing to SymptomParadox

Thank you for your interest in contributing to SymptomParadox! This project was created for the Gemini 3 Hackathon and we welcome contributions from the community.

## Project Vision

SymptomParadox aims to support clinical decision-making by identifying contradictions between subjective patient reports and objective clinical findings. Our goal is to:

1. Reduce cognitive biases in clinical reasoning
2. Encourage holistic biopsychosocial assessment
3. Support, not replace, clinical judgment
4. Maintain patient safety and ethical considerations

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- Clear description of the problem
- Steps to reproduce
- Expected vs actual behavior
- Screenshots if applicable
- Browser/environment details

### Suggesting Features

For feature requests:
- Describe the clinical use case
- Explain the expected benefit
- Consider safety and ethical implications
- Note any regulatory considerations

### Code Contributions

1. **Fork the repository**
2. **Create a feature branch**
   ```bash
   git checkout -b feature/your-feature-name
   ```

3. **Make your changes**
   - Follow existing code style
   - Add comments for complex logic
   - Update documentation as needed

4. **Test your changes**
   ```bash
   npm run build
   npm run lint
   ```

5. **Commit your changes**
   ```bash
   git commit -m "Add: brief description of changes"
   ```

6. **Push to your fork**
   ```bash
   git push origin feature/your-feature-name
   ```

7. **Create a Pull Request**
   - Describe your changes
   - Reference any related issues
   - Include screenshots for UI changes

## Code Style

### TypeScript/React
- Use TypeScript for type safety
- Follow React hooks best practices
- Use functional components
- Keep components focused and single-purpose

### CSS/Styling
- Use Tailwind CSS utility classes
- Follow the clinical color scheme
- Ensure mobile responsiveness
- Maintain accessibility standards

### Naming Conventions
- Components: PascalCase (`ContradictionScore.tsx`)
- Functions: camelCase (`handleAnalyze`)
- Constants: UPPER_SNAKE_CASE (`MAX_SCORE`)
- Types/Interfaces: PascalCase (`AnalysisResult`)

## Project Structure

```
src/
├── components/        # React components
├── data/             # Demo cases and static data
├── types/            # TypeScript interfaces
├── App.tsx           # Main application
└── main.tsx          # Entry point

netlify/
└── functions/        # Serverless functions
    └── analyze.mts   # AI analysis endpoint
```

## Safety Guidelines

When contributing, always consider:

### Medical Safety
- Never add diagnostic features
- Don't suggest treatments or medications
- Maintain non-judgmental language
- Include appropriate disclaimers
- Acknowledge limitations

### Data Privacy
- Don't store PHI/PII without proper safeguards
- Use environment variables for secrets
- Consider HIPAA implications for production use
- Document data handling practices

### AI Safety
- Be transparent about AI limitations
- Show confidence levels
- Provide explainable outputs
- Allow clinician override
- Test for biases in AI responses

## Testing

### Manual Testing Checklist
- [ ] Test with all demo cases
- [ ] Verify mobile responsiveness
- [ ] Check accessibility (screen readers, keyboard nav)
- [ ] Test error handling
- [ ] Verify export functionality
- [ ] Test with various input lengths
- [ ] Check all disclaimers present

### Gemini API Testing
- Test with API key from environment
- Verify error handling for API failures
- Check timeout handling
- Test response parsing

## Documentation

Update documentation when:
- Adding new features
- Changing API interfaces
- Modifying deployment process
- Adding dependencies
- Changing configuration

Files to update:
- `README.md` - Overview and setup
- `FEATURES.md` - Feature documentation
- `DEPLOYMENT_GUIDE.md` - Deployment instructions
- Code comments - Complex logic

## Gemini AI Integration

When modifying the AI analysis:

### Prompt Engineering
- Keep prompts clear and specific
- Include safety constraints
- Request structured JSON output
- Specify confidence levels
- Define limitation acknowledgments

### Response Handling
- Parse JSON safely with error handling
- Validate response structure
- Provide fallback for parsing errors
- Log errors for debugging
- Never expose raw API responses to users

## Clinical Accuracy

### Domain Expertise
- Consult medical professionals when possible
- Research clinical terminology
- Verify medical accuracy of examples
- Use evidence-based practices
- Avoid medical misconceptions

### Demo Cases
When adding demo cases:
- Use realistic clinical scenarios
- Include appropriate details
- Vary contradiction levels
- Cover different patient presentations
- Maintain medical plausibility

## Accessibility

Ensure all contributions:
- Use semantic HTML
- Include ARIA labels where needed
- Support keyboard navigation
- Maintain color contrast ratios
- Provide text alternatives for visual content
- Test with screen readers

## Performance

Optimize for:
- Fast load times
- Minimal bundle size
- Quick API responses
- Smooth interactions
- Mobile performance

## Ethics and Compliance

### Ethical Considerations
- Patient autonomy and dignity
- Non-maleficence (do no harm)
- Beneficence (do good)
- Justice and fairness
- Transparency about AI use

### Legal Considerations
- Not FDA-approved medical device
- Educational/research use only
- No clinical claims
- Proper disclaimers
- Liability limitations

## Questions?

For questions about contributing:
- Open a GitHub issue
- Tag with "question" label
- Provide context for your question

## Recognition

Contributors will be recognized in:
- GitHub contributors list
- Project documentation
- Release notes

## Code of Conduct

### Our Pledge
- Be respectful and inclusive
- Welcome diverse perspectives
- Focus on what's best for patients
- Maintain professional discourse
- Support fellow contributors

### Unacceptable Behavior
- Harassment or discrimination
- Making medical claims without evidence
- Ignoring safety guidelines
- Sharing sensitive patient data
- Disrespectful communication

## License

By contributing, you agree that your contributions will be licensed under the MIT License with the medical disclaimer (see LICENSE file).

## Thank You!

Your contributions help make clinical decision support safer and more effective. Thank you for helping improve SymptomParadox!

---

**Note**: This is a hackathon project. For production clinical use, additional regulatory compliance, validation, and safety measures would be required.
