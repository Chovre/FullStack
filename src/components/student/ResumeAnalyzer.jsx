import React, { useState } from "react";

function ResumeAnalyzer() {
  const [file, setFile] = useState(null);
  const [analysis, setAnalysis] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleFileChange = (e) => {
    const selectedFile = e.target.files[0];
    if (selectedFile) {
      setFile(selectedFile);
    }
  };

  const handleAnalyze = () => {
    if (!file) return;
    
    setIsAnalyzing(true);
    setTimeout(() => {
      setAnalysis({
        score: 78,
        strengths: [
          "Clear project descriptions",
          "Good technical skills section",
          "Proper formatting and structure"
        ],
        improvements: [
          "Add more quantifiable achievements",
          "Include GitHub profile link",
          "Add relevant certifications"
        ],
        atsScore: 85
      });
      setIsAnalyzing(false);
    }, 2000);
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">AI Resume Analyzer</h1>
        <p className="text-blue-100">Get personalized feedback using advanced AI technology</p>
      </div>

      <div className="grid grid-cols-2 gap-6">
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Upload Your Resume</h3>
          
          <div className="border-2 border-dashed border-gray-300 rounded-xl p-8 text-center">
            <div className="text-4xl mb-4">📄</div>
            <p className="text-gray-600 mb-4">Upload your resume in PDF format</p>
            <input
              type="file"
              accept=".pdf"
              onChange={handleFileChange}
              className="hidden"
              id="resume-upload"
            />
            <label
              htmlFor="resume-upload"
              className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-3 rounded-lg font-semibold cursor-pointer inline-block"
            >
              Choose File
            </label>
            {file && (
              <p className="mt-3 text-sm text-green-600 font-medium">
                ✓ {file.name}
              </p>
            )}
          </div>

          <button
            onClick={handleAnalyze}
            disabled={!file || isAnalyzing}
            className={`w-full mt-6 py-3 rounded-lg font-semibold transition-all ${
              !file || isAnalyzing
                ? 'bg-gray-400 cursor-not-allowed'
                : 'bg-green-600 hover:bg-green-700 text-white'
            }`}
          >
            {isAnalyzing ? 'Analyzing...' : 'Analyze Resume with AI'}
          </button>
        </div>

        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Analysis Results</h3>
          
          {analysis ? (
            <div className="space-y-6">
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-green-500 rounded-xl p-4 text-white text-center">
                  <div className="text-2xl font-bold">{analysis.score}%</div>
                  <div className="text-sm">Overall Score</div>
                </div>
                <div className="bg-blue-500 rounded-xl p-4 text-white text-center">
                  <div className="text-2xl font-bold">{analysis.atsScore}%</div>
                  <div className="text-sm">ATS Score</div>
                </div>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Strengths</h4>
                <ul className="space-y-2">
                  {analysis.strengths.map((strength, index) => (
                    <li key={index} className="text-sm text-gray-600 bg-green-50 p-3 rounded-lg">
                      ✓ {strength}
                    </li>
                  ))}
                </ul>
              </div>

              <div>
                <h4 className="font-semibold text-gray-800 mb-3">Areas for Improvement</h4>
                <ul className="space-y-2">
                  {analysis.improvements.map((improvement, index) => (
                    <li key={index} className="text-sm text-gray-600 bg-orange-50 p-3 rounded-lg">
                      💡 {improvement}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ) : (
            <div className="text-center py-12 text-gray-500">
              <div className="text-4xl mb-4">🤖</div>
              <p>Upload your resume to get AI-powered analysis.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}

export default ResumeAnalyzer;