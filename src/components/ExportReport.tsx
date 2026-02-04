import { AnalysisResult, PatientInput } from '../types';

interface ExportReportProps {
  result: AnalysisResult;
  patientInput: PatientInput;
}

export default function ExportReport({ result, patientInput }: ExportReportProps) {
  const generateMarkdown = () => {
    const date = new Date().toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'long',
      day: 'numeric',
    });

    let markdown = `# SymptomParadox Analysis Report\n\n`;
    markdown += `**Generated:** ${date}\n\n`;
    markdown += `---\n\n`;
    
    markdown += `## ⚠️ DISCLAIMER\n\n`;
    markdown += `This is a decision support tool output. Not a diagnosis. Clinical judgment required.\n\n`;
    markdown += `---\n\n`;

    markdown += `## Contradiction Score: ${result.contradictionScore}/100\n\n`;
    markdown += `**Confidence:** ${result.confidence}%\n\n`;

    if (result.contradictionTypes.length > 0) {
      markdown += `## Contradictions Detected\n\n`;
      result.contradictionTypes.forEach((c, i) => {
        markdown += `### ${i + 1}. ${c.type} (${c.severity.toUpperCase()})\n\n`;
        markdown += `${c.description}\n\n`;
        
        if (c.evidence.subjective.length > 0) {
          markdown += `**Subjective Evidence:**\n`;
          c.evidence.subjective.forEach(e => {
            markdown += `- "${e}"\n`;
          });
          markdown += `\n`;
        }
        
        if (c.evidence.objective.length > 0) {
          markdown += `**Objective Evidence:**\n`;
          c.evidence.objective.forEach(e => {
            markdown += `- "${e}"\n`;
          });
          markdown += `\n`;
        }
      });
    }

    if (result.biasFlags.length > 0) {
      markdown += `## Cognitive Bias Alerts\n\n`;
      result.biasFlags.forEach((bias, i) => {
        markdown += `### ${i + 1}. ${bias.biasType}\n\n`;
        markdown += `${bias.description}\n\n`;
        markdown += `**Suggestion:** ${bias.suggestion}\n\n`;
      });
    }

    if (result.nextQuestions.length > 0) {
      markdown += `## Suggested Next Questions\n\n`;
      result.nextQuestions.forEach((q, i) => {
        markdown += `${i + 1}. ${q}\n`;
      });
      markdown += `\n`;
    }

    if (result.psychosomaticSignals.length > 0) {
      markdown += `## Psychosomatic Pattern Signals\n\n`;
      result.psychosomaticSignals.forEach(s => {
        markdown += `- ${s}\n`;
      });
      markdown += `\n`;
    }

    if (result.explanations.length > 0) {
      markdown += `## Key Insights\n\n`;
      result.explanations.forEach(e => {
        markdown += `- ${e}\n`;
      });
      markdown += `\n`;
    }

    if (result.limitations.length > 0) {
      markdown += `## Analysis Limitations\n\n`;
      result.limitations.forEach(l => {
        markdown += `- ${l}\n`;
      });
      markdown += `\n`;
    }

    markdown += `---\n\n`;
    markdown += `## Input Summary\n\n`;
    markdown += `**Subjective Narrative:**\n${patientInput.subjectiveText}\n\n`;
    markdown += `**Objective Summary:**\n${patientInput.objectiveSummary}\n\n`;

    return markdown;
  };

  const handleExport = () => {
    const markdown = generateMarkdown();
    const blob = new Blob([markdown], { type: 'text/markdown' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `symptomparadox-report-${Date.now()}.md`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
  };

  return (
    <button
      onClick={handleExport}
      className="btn-secondary text-sm"
    >
      📄 Export Report (Markdown)
    </button>
  );
}
