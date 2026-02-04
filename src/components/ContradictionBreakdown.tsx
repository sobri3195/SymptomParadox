import { ContradictionType } from '../types';

interface ContradictionBreakdownProps {
  contradictions: ContradictionType[];
}

export default function ContradictionBreakdown({ contradictions }: ContradictionBreakdownProps) {
  if (contradictions.length === 0) {
    return null;
  }

  const getSeverityBadge = (severity: string) => {
    const colors = {
      low: 'bg-green-100 text-green-800',
      medium: 'bg-yellow-100 text-yellow-800',
      high: 'bg-red-100 text-red-800',
    };
    return colors[severity as keyof typeof colors] || colors.low;
  };

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <span>🔍</span>
        Contradiction Analysis
      </h3>
      
      <div className="space-y-4">
        {contradictions.map((contradiction, index) => (
          <div key={index} className="border-l-4 border-clinical-500 pl-4 py-2">
            <div className="flex items-start justify-between mb-2">
              <h4 className="font-semibold text-gray-800">{contradiction.type}</h4>
              <span className={`px-2 py-1 rounded-full text-xs font-semibold ${getSeverityBadge(contradiction.severity)}`}>
                {contradiction.severity.toUpperCase()}
              </span>
            </div>
            
            <p className="text-gray-700 text-sm mb-3">{contradiction.description}</p>
            
            <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
              {contradiction.evidence.subjective.length > 0 && (
                <div className="bg-amber-50 p-3 rounded-lg">
                  <div className="text-xs font-semibold text-amber-800 mb-2">
                    SUBJECTIVE EVIDENCE
                  </div>
                  <ul className="space-y-1">
                    {contradiction.evidence.subjective.map((item, i) => (
                      <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                        <span className="text-amber-500">▪</span>
                        <span>"{item}"</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
              
              {contradiction.evidence.objective.length > 0 && (
                <div className="bg-blue-50 p-3 rounded-lg">
                  <div className="text-xs font-semibold text-blue-800 mb-2">
                    OBJECTIVE EVIDENCE
                  </div>
                  <ul className="space-y-1">
                    {contradiction.evidence.objective.map((item, i) => (
                      <li key={i} className="text-xs text-gray-700 flex items-start gap-2">
                        <span className="text-blue-500">▪</span>
                        <span>"{item}"</span>
                      </li>
                    ))}
                  </ul>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
