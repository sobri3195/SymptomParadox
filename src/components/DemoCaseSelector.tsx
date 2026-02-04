import { demoCases } from '../data/demoCases';

interface DemoCaseSelectorProps {
  onLoadCase: (caseId: string) => void;
}

export default function DemoCaseSelector({ onLoadCase }: DemoCaseSelectorProps) {
  return (
    <div className="card mb-6 bg-gradient-to-r from-clinical-50 to-blue-50">
      <h3 className="text-lg font-semibold text-gray-800 mb-3">
        📋 Demo Cases (Quick Start)
      </h3>
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3">
        {demoCases.map((demoCase) => (
          <button
            key={demoCase.id}
            onClick={() => onLoadCase(demoCase.id)}
            className="text-left p-4 bg-white rounded-lg border-2 border-clinical-200 hover:border-clinical-500 hover:shadow-md transition-all"
          >
            <div className="font-medium text-clinical-800 mb-1">
              {demoCase.title}
            </div>
            <div className="text-xs text-gray-600">
              {demoCase.description}
            </div>
            {demoCase.expectedScore && (
              <div className="text-xs text-clinical-600 mt-2 font-semibold">
                Expected Score: ~{demoCase.expectedScore}
              </div>
            )}
          </button>
        ))}
      </div>
    </div>
  );
}
