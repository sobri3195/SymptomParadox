import { AnalysisResult, PatientInput } from '../types';
import ContradictionScore from './ContradictionScore';
import ContradictionBreakdown from './ContradictionBreakdown';
import BiasAlerts from './BiasAlerts';
import NextSteps from './NextSteps';
import ExportReport from './ExportReport';

interface AnalysisResultsProps {
  result: AnalysisResult;
  patientInput: PatientInput;
}

export default function AnalysisResults({ result, patientInput }: AnalysisResultsProps) {
  return (
    <div className="space-y-6">
      <div className="card bg-gradient-to-r from-clinical-50 to-blue-50">
        <h2 className="text-2xl font-bold text-gray-800 mb-4 flex items-center gap-2">
          <span className="text-3xl">📊</span>
          Analysis Results
        </h2>
        
        <div className="flex items-center justify-between mb-4">
          <div className="text-sm text-gray-600">
            Analysis confidence: <span className="font-semibold">{result.confidence}%</span>
          </div>
          <ExportReport result={result} patientInput={patientInput} />
        </div>
      </div>

      <ContradictionScore 
        score={result.contradictionScore} 
        confidence={result.confidence} 
      />

      <ContradictionBreakdown contradictions={result.contradictionTypes} />

      <BiasAlerts biasFlags={result.biasFlags} />

      <NextSteps
        nextQuestions={result.nextQuestions}
        psychosomaticSignals={result.psychosomaticSignals}
        explanations={result.explanations}
      />

      {result.limitations.length > 0 && (
        <div className="card bg-gray-50">
          <h3 className="font-semibold text-gray-800 mb-3 flex items-center gap-2">
            <span>⚠️</span>
            Analysis Limitations
          </h3>
          <ul className="space-y-2">
            {result.limitations.map((limitation, index) => (
              <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                <span className="text-gray-400">•</span>
                <span>{limitation}</span>
              </li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}
