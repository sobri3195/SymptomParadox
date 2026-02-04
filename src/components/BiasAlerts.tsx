import { BiasFlag } from '../types';

interface BiasAlertsProps {
  biasFlags: BiasFlag[];
}

const biasIcons: Record<string, string> = {
  'Anchoring Bias': '⚓',
  'Confirmation Bias': '🔍',
  'Premature Closure': '⏩',
  'Availability Bias': '💭',
  'Diagnostic Momentum': '🎯',
  'Search Satisfying': '✓',
};

export default function BiasAlerts({ biasFlags }: BiasAlertsProps) {
  if (biasFlags.length === 0) {
    return (
      <div className="card bg-green-50 border-green-200">
        <h3 className="text-lg font-semibold text-green-800 mb-2 flex items-center gap-2">
          <span>✅</span>
          No Cognitive Bias Alerts
        </h3>
        <p className="text-sm text-green-700">
          No significant cognitive bias patterns detected in the current assessment approach.
        </p>
      </div>
    );
  }

  return (
    <div className="card">
      <h3 className="text-lg font-semibold text-gray-800 mb-4 flex items-center gap-2">
        <span>🧠</span>
        Cognitive Bias Alerts
      </h3>
      
      <div className="mb-3 p-3 bg-purple-50 rounded-lg text-sm text-purple-800">
        These alerts highlight potential cognitive biases that may affect clinical reasoning. 
        They are suggestions for reflection, not definitive assessments.
      </div>

      <div className="space-y-4">
        {biasFlags.map((bias, index) => {
          const icon = biasIcons[bias.biasType] || '🔔';
          
          return (
            <div key={index} className="border-l-4 border-purple-500 pl-4 py-2 bg-purple-50 rounded-r-lg">
              <div className="flex items-start gap-2 mb-2">
                <span className="text-2xl">{icon}</span>
                <div className="flex-1">
                  <h4 className="font-semibold text-purple-900">{bias.biasType}</h4>
                  <p className="text-sm text-gray-700 mt-1">{bias.description}</p>
                </div>
              </div>
              
              <div className="mt-3 p-3 bg-white rounded-lg">
                <div className="text-xs font-semibold text-purple-800 mb-1">
                  💡 SUGGESTION
                </div>
                <p className="text-sm text-gray-700">{bias.suggestion}</p>
              </div>
            </div>
          );
        })}
      </div>
    </div>
  );
}
