interface NextStepsProps {
  nextQuestions: string[];
  psychosomaticSignals: string[];
  explanations: string[];
}

export default function NextSteps({ nextQuestions, psychosomaticSignals, explanations }: NextStepsProps) {
  return (
    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
          <span>❓</span>
          Suggested Next Questions
        </h3>
        
        {nextQuestions.length === 0 ? (
          <p className="text-sm text-gray-500">No specific questions suggested.</p>
        ) : (
          <ul className="space-y-3">
            {nextQuestions.map((question, index) => (
              <li key={index} className="flex items-start gap-3 p-3 bg-clinical-50 rounded-lg hover:bg-clinical-100 transition-colors">
                <span className="text-clinical-600 font-bold text-lg">{index + 1}.</span>
                <span className="text-gray-700 text-sm flex-1">{question}</span>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="space-y-6">
        {psychosomaticSignals.length > 0 && (
          <div className="card bg-teal-50 border-teal-200">
            <h3 className="text-lg font-semibold text-teal-900 mb-4 flex items-center gap-2">
              <span>🌟</span>
              Psychosomatic Pattern Signals
            </h3>
            
            <div className="mb-3 p-2 bg-teal-100 rounded text-xs text-teal-800">
              <strong>Note:</strong> These are non-judgmental observations that may warrant 
              holistic or biopsychosocial consideration.
            </div>

            <ul className="space-y-2">
              {psychosomaticSignals.map((signal, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start gap-2">
                  <span className="text-teal-500">•</span>
                  <span>{signal}</span>
                </li>
              ))}
            </ul>
          </div>
        )}

        {explanations.length > 0 && (
          <div className="card">
            <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
              <span>💡</span>
              Key Insights
            </h3>
            
            <ul className="space-y-2">
              {explanations.map((explanation, index) => (
                <li key={index} className="text-sm text-gray-700 flex items-start gap-2 p-2 bg-gray-50 rounded">
                  <span className="text-clinical-500">▸</span>
                  <span>{explanation}</span>
                </li>
              ))}
            </ul>
          </div>
        )}
      </div>
    </div>
  );
}
