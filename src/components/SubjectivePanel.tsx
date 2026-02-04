import { useState } from 'react';
import { PatientInput } from '../types';

interface SubjectivePanelProps {
  value: PatientInput;
  onChange: (value: PatientInput) => void;
}

const commonSymptoms = [
  'Pain', 'Fatigue', 'Nausea', 'Headache', 'Dizziness', 'Weakness',
  'Shortness of Breath', 'Anxiety', 'Sleep Problems', 'Appetite Changes'
];

export default function SubjectivePanel({ value, onChange }: SubjectivePanelProps) {
  const [newSymptom, setNewSymptom] = useState('');

  const addSymptom = (name: string) => {
    if (name.trim() && !value.symptoms.find(s => s.name === name)) {
      onChange({
        ...value,
        symptoms: [...value.symptoms, { name: name.trim(), severity: 5 }],
      });
      setNewSymptom('');
    }
  };

  const removeSymptom = (index: number) => {
    onChange({
      ...value,
      symptoms: value.symptoms.filter((_, i) => i !== index),
    });
  };

  const updateSymptomSeverity = (index: number, severity: number) => {
    const updated = [...value.symptoms];
    updated[index] = { ...updated[index], severity };
    onChange({ ...value, symptoms: updated });
  };

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-2xl">📝</span>
        Subjective Data
      </h2>

      <div className="mb-4">
        <label className="label">
          Patient Narrative (Chief Complaint & History)
        </label>
        <textarea
          value={value.subjectiveText}
          onChange={(e) => onChange({ ...value, subjectiveText: e.target.value })}
          className="input-field min-h-32"
          placeholder="Enter the patient's subjective description of symptoms, timeline, and concerns..."
        />
        <div className="text-xs text-gray-500 mt-1">
          {value.subjectiveText.length} characters
        </div>
      </div>

      <div>
        <label className="label">Symptom Severity Ratings</label>
        
        <div className="mb-3">
          <div className="flex gap-2">
            <input
              type="text"
              value={newSymptom}
              onChange={(e) => setNewSymptom(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && addSymptom(newSymptom)}
              className="input-field flex-1"
              placeholder="Add custom symptom..."
            />
            <button
              onClick={() => addSymptom(newSymptom)}
              className="btn-primary"
            >
              Add
            </button>
          </div>
          
          <div className="flex flex-wrap gap-2 mt-2">
            {commonSymptoms.map((symptom) => (
              <button
                key={symptom}
                onClick={() => addSymptom(symptom)}
                disabled={value.symptoms.some(s => s.name === symptom)}
                className="px-3 py-1 text-sm bg-clinical-100 text-clinical-700 rounded-full hover:bg-clinical-200 disabled:opacity-40 disabled:cursor-not-allowed transition-colors"
              >
                + {symptom}
              </button>
            ))}
          </div>
        </div>

        <div className="space-y-3">
          {value.symptoms.map((symptom, index) => (
            <div key={index} className="flex items-center gap-3 p-3 bg-gray-50 rounded-lg">
              <div className="flex-1">
                <div className="font-medium text-gray-800 mb-1">{symptom.name}</div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={symptom.severity}
                  onChange={(e) => updateSymptomSeverity(index, parseInt(e.target.value))}
                  className="w-full"
                />
                <div className="flex justify-between text-xs text-gray-500 mt-1">
                  <span>Mild (1)</span>
                  <span className="font-semibold text-clinical-600">
                    {symptom.severity}/10
                  </span>
                  <span>Severe (10)</span>
                </div>
              </div>
              <button
                onClick={() => removeSymptom(index)}
                className="text-red-500 hover:text-red-700 text-xl"
                title="Remove symptom"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
