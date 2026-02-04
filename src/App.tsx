import { useState } from 'react';
import { PatientInput, AnalysisResult } from './types';
import { demoCases } from './data/demoCases';
import SubjectivePanel from './components/SubjectivePanel';
import ObjectivePanel from './components/ObjectivePanel';
import TimelinePanel from './components/TimelinePanel';
import AnalysisResults from './components/AnalysisResults';
import DemoCaseSelector from './components/DemoCaseSelector';
import Header from './components/Header';
import Disclaimer from './components/Disclaimer';

function App() {
  const [patientInput, setPatientInput] = useState<PatientInput>({
    subjectiveText: '',
    symptoms: [],
    timeline: [],
    objectiveSummary: '',
    structuredFindings: {
      vitals: {},
      labs: [],
      imaging: '',
    },
  });

  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleAnalyze = async () => {
    setIsAnalyzing(true);
    setError(null);

    try {
      const response = await fetch('/.netlify/functions/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(patientInput),
      });

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`);
      }

      const result: AnalysisResult = await response.json();
      setAnalysisResult(result);
    } catch (err) {
      setError(err instanceof Error ? err.message : 'An error occurred during analysis');
      console.error('Analysis error:', err);
    } finally {
      setIsAnalyzing(false);
    }
  };

  const handleLoadDemoCase = (caseId: string) => {
    const demoCase = demoCases.find(c => c.id === caseId);
    if (demoCase) {
      setPatientInput(demoCase.data);
      setAnalysisResult(null);
      setError(null);
    }
  };

  const handleReset = () => {
    setPatientInput({
      subjectiveText: '',
      symptoms: [],
      timeline: [],
      objectiveSummary: '',
      structuredFindings: {
        vitals: {},
        labs: [],
        imaging: '',
      },
    });
    setAnalysisResult(null);
    setError(null);
  };

  const canAnalyze = patientInput.subjectiveText.trim().length > 10 && 
                     patientInput.objectiveSummary.trim().length > 10;

  return (
    <div className="min-h-screen bg-gray-50">
      <Header />
      
      <main className="container mx-auto px-4 py-8 max-w-7xl">
        <Disclaimer />

        <DemoCaseSelector onLoadCase={handleLoadDemoCase} />

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
          <div className="space-y-6">
            <SubjectivePanel
              value={patientInput}
              onChange={setPatientInput}
            />
            
            <TimelinePanel
              timeline={patientInput.timeline}
              onChange={(timeline) => setPatientInput({ ...patientInput, timeline })}
            />
          </div>

          <div>
            <ObjectivePanel
              value={patientInput}
              onChange={setPatientInput}
            />
          </div>
        </div>

        <div className="flex justify-center gap-4 mb-8">
          <button
            onClick={handleAnalyze}
            disabled={!canAnalyze || isAnalyzing}
            className="btn-primary px-8 py-3 text-lg"
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Contradiction'}
          </button>
          
          <button
            onClick={handleReset}
            className="btn-secondary px-8 py-3 text-lg"
          >
            Reset
          </button>
        </div>

        {error && (
          <div className="card bg-red-50 border-red-300 text-red-800 mb-6">
            <h3 className="font-semibold mb-2">Error</h3>
            <p>{error}</p>
          </div>
        )}

        {analysisResult && (
          <AnalysisResults result={analysisResult} patientInput={patientInput} />
        )}
      </main>
    </div>
  );
}

export default App;
