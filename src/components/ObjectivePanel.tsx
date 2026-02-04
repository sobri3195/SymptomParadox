import { PatientInput } from '../types';

interface ObjectivePanelProps {
  value: PatientInput;
  onChange: (value: PatientInput) => void;
}

export default function ObjectivePanel({ value, onChange }: ObjectivePanelProps) {
  const updateVitals = (key: string, val: string) => {
    onChange({
      ...value,
      structuredFindings: {
        ...value.structuredFindings,
        vitals: {
          ...value.structuredFindings.vitals,
          [key]: val,
        },
      },
    });
  };

  const addLab = () => {
    onChange({
      ...value,
      structuredFindings: {
        ...value.structuredFindings,
        labs: [
          ...(value.structuredFindings.labs || []),
          { name: '', value: '', unit: '', reference: '' },
        ],
      },
    });
  };

  const updateLab = (index: number, field: string, val: string) => {
    const labs = [...(value.structuredFindings.labs || [])];
    labs[index] = { ...labs[index], [field]: val };
    onChange({
      ...value,
      structuredFindings: {
        ...value.structuredFindings,
        labs,
      },
    });
  };

  const removeLab = (index: number) => {
    onChange({
      ...value,
      structuredFindings: {
        ...value.structuredFindings,
        labs: value.structuredFindings.labs?.filter((_, i) => i !== index),
      },
    });
  };

  return (
    <div className="card">
      <h2 className="text-xl font-bold text-gray-800 mb-4 flex items-center gap-2">
        <span className="text-2xl">🔬</span>
        Objective Findings
      </h2>

      <div className="mb-4">
        <label className="label">Clinical Exam Summary</label>
        <textarea
          value={value.objectiveSummary}
          onChange={(e) => onChange({ ...value, objectiveSummary: e.target.value })}
          className="input-field min-h-24"
          placeholder="Enter physical examination findings, patient appearance, behavior..."
        />
      </div>

      <div className="mb-4">
        <label className="label">Vital Signs</label>
        <div className="grid grid-cols-2 gap-3">
          <input
            type="text"
            placeholder="BP (e.g., 120/80)"
            value={value.structuredFindings.vitals?.bp || ''}
            onChange={(e) => updateVitals('bp', e.target.value)}
            className="input-field text-sm"
          />
          <input
            type="text"
            placeholder="HR (bpm)"
            value={value.structuredFindings.vitals?.hr || ''}
            onChange={(e) => updateVitals('hr', e.target.value)}
            className="input-field text-sm"
          />
          <input
            type="text"
            placeholder="Temp (°C)"
            value={value.structuredFindings.vitals?.temp || ''}
            onChange={(e) => updateVitals('temp', e.target.value)}
            className="input-field text-sm"
          />
          <input
            type="text"
            placeholder="RR (breaths/min)"
            value={value.structuredFindings.vitals?.rr || ''}
            onChange={(e) => updateVitals('rr', e.target.value)}
            className="input-field text-sm"
          />
          <input
            type="text"
            placeholder="O2 Sat (%)"
            value={value.structuredFindings.vitals?.o2sat || ''}
            onChange={(e) => updateVitals('o2sat', e.target.value)}
            className="input-field text-sm col-span-2"
          />
        </div>
      </div>

      <div className="mb-4">
        <div className="flex justify-between items-center mb-2">
          <label className="label mb-0">Laboratory Results</label>
          <button onClick={addLab} className="text-sm btn-secondary py-1">
            + Add Lab
          </button>
        </div>
        
        <div className="space-y-2">
          {value.structuredFindings.labs?.map((lab, index) => (
            <div key={index} className="flex gap-2 items-start p-2 bg-gray-50 rounded">
              <input
                type="text"
                placeholder="Test Name"
                value={lab.name}
                onChange={(e) => updateLab(index, 'name', e.target.value)}
                className="input-field text-sm flex-1"
              />
              <input
                type="text"
                placeholder="Value"
                value={lab.value}
                onChange={(e) => updateLab(index, 'value', e.target.value)}
                className="input-field text-sm w-20"
              />
              <input
                type="text"
                placeholder="Unit"
                value={lab.unit}
                onChange={(e) => updateLab(index, 'unit', e.target.value)}
                className="input-field text-sm w-20"
              />
              <input
                type="text"
                placeholder="Reference"
                value={lab.reference}
                onChange={(e) => updateLab(index, 'reference', e.target.value)}
                className="input-field text-sm flex-1"
              />
              <button
                onClick={() => removeLab(index)}
                className="text-red-500 hover:text-red-700 text-xl px-2"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      </div>

      <div>
        <label className="label">Imaging Summary</label>
        <textarea
          value={value.structuredFindings.imaging || ''}
          onChange={(e) => onChange({
            ...value,
            structuredFindings: {
              ...value.structuredFindings,
              imaging: e.target.value,
            },
          })}
          className="input-field min-h-20"
          placeholder="Summarize relevant imaging findings (X-ray, CT, MRI, ultrasound)..."
        />
      </div>
    </div>
  );
}
