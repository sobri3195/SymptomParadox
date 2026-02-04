export default function Header() {
  return (
    <header className="bg-clinical-800 text-white shadow-lg">
      <div className="container mx-auto px-4 py-6 max-w-7xl">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-3xl font-bold">SymptomParadox</h1>
            <p className="text-clinical-200 mt-1">
              Clinical Reasoning Support Tool
            </p>
          </div>
          <div className="text-right">
            <div className="text-sm text-clinical-200">
              Gemini 3 Hackathon
            </div>
            <div className="text-xs text-clinical-300 mt-1">
              Decision Support Tool
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
