export default function Disclaimer() {
  return (
    <div className="card bg-yellow-50 border-yellow-300 mb-6">
      <div className="flex items-start gap-3">
        <div className="text-yellow-600 text-2xl">⚠️</div>
        <div>
          <h3 className="font-semibold text-yellow-900 mb-2">
            Clinical Decision Support Disclaimer
          </h3>
          <p className="text-sm text-yellow-800 leading-relaxed">
            This tool provides <strong>decision support only</strong> and does not diagnose, prescribe, 
            or replace clinical judgment. All outputs should be reviewed by qualified clinicians. 
            This system detects potential contradictions and suggests areas for further investigation. 
            Always use your professional judgment and consider the full clinical context. 
            <strong> Not for emergency use.</strong>
          </p>
        </div>
      </div>
    </div>
  );
}
