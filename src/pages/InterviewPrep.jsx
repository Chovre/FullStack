import React, { useState } from "react";

function InterviewPrep() {
  const [activeCategory, setActiveCategory] = useState("technical");
  const [selectedQuestion, setSelectedQuestion] = useState(null);

  const categories = {
    technical: {
      title: "Technical Questions",
      icon: "💻",
      questions: [
        {
          id: 1,
          question: "Explain the concept of closures in JavaScript.",
          answer: "Closures are functions that have access to variables from their outer (enclosing) scope even after the outer function has returned. They 'remember' the environment in which they were created.",
          difficulty: "Medium",
          tags: ["JavaScript", "Fundamentals"]
        },
        {
          id: 2,
          question: "What is the difference between let, const, and var?",
          answer: "var is function-scoped and can be redeclared. let and const are block-scoped. let can be reassigned but not redeclared, while const cannot be reassigned or redeclared.",
          difficulty: "Easy",
          tags: ["JavaScript", "ES6"]
        },
        {
          id: 3,
          question: "Explain time complexity of common sorting algorithms.",
          answer: "Bubble Sort: O(n²), Quick Sort: O(n log n) average, Merge Sort: O(n log n), Heap Sort: O(n log n), Insertion Sort: O(n²) worst case.",
          difficulty: "Hard",
          tags: ["Algorithms", "Sorting"]
        }
      ]
    },
    hr: {
      title: "HR Questions",
      icon: "👥",
      questions: [
        {
          id: 1,
          question: "Tell me about yourself.",
          answer: "Structure your answer: Current role/education → Relevant experience/skills → Career goals → Why you're interested in this position. Keep it 2-3 minutes max.",
          difficulty: "Easy",
          tags: ["Introduction", "Personal"]
        },
        {
          id: 2,
          question: "What are your strengths and weaknesses?",
          answer: "Strengths: Choose relevant technical/non-technical skills. Weaknesses: Be honest but show self-awareness and steps you're taking to improve.",
          difficulty: "Medium",
          tags: ["Self-assessment"]
        }
      ]
    },
    behavioral: {
      title: "Behavioral Questions",
      icon: "🧠",
      questions: [
        {
          id: 1,
          question: "Describe a challenging project and how you handled it.",
          answer: "Use STAR method: Situation, Task, Action, Result. Focus on your specific contributions and what you learned.",
          difficulty: "Medium",
          tags: ["Experience", "Problem-solving"]
        }
      ]
    }
  };

  return (
    <div className="space-y-6">
      <div className="bg-gradient-to-r from-blue-600 to-purple-600 rounded-2xl p-8 text-white">
        <h1 className="text-3xl font-bold mb-2">Interview Preparation</h1>
        <p className="text-blue-100">Practice common interview questions and improve your answering technique</p>
      </div>

      <div className="grid grid-cols-4 gap-6">
        {/* Categories Sidebar */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Question Categories</h3>
          <div className="space-y-2">
            {Object.entries(categories).map(([key, category]) => (
              <button
                key={key}
                onClick={() => setActiveCategory(key)}
                className={`w-full flex items-center space-x-3 p-3 rounded-lg text-left transition-colors ${
                  activeCategory === key 
                    ? 'bg-blue-50 text-blue-600 border border-blue-200' 
                    : 'text-gray-700 hover:bg-gray-50'
                }`}
              >
                <span className="text-xl">{category.icon}</span>
                <span className="font-medium">{category.title}</span>
              </button>
            ))}
          </div>
        </div>

        {/* Questions List */}
        <div className="col-span-2 bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">
            {categories[activeCategory].title}
          </h3>
          <div className="space-y-3">
            {categories[activeCategory].questions.map((q) => (
              <div
                key={q.id}
                onClick={() => setSelectedQuestion(q)}
                className={`p-4 border rounded-lg cursor-pointer transition-all hover:border-blue-300 ${
                  selectedQuestion?.id === q.id 
                    ? 'border-blue-500 bg-blue-50' 
                    : 'border-gray-200'
                }`}
              >
                <div className="flex justify-between items-start mb-2">
                  <h4 className="font-semibold text-gray-800">{q.question}</h4>
                  <span className={`px-2 py-1 rounded text-xs font-medium ${
                    q.difficulty === 'Easy' ? 'bg-green-100 text-green-600' :
                    q.difficulty === 'Medium' ? 'bg-yellow-100 text-yellow-600' :
                    'bg-red-100 text-red-600'
                  }`}>
                    {q.difficulty}
                  </span>
                </div>
                <div className="flex gap-2">
                  {q.tags.map((tag, index) => (
                    <span key={index} className="bg-gray-100 text-gray-600 px-2 py-1 rounded text-xs">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Question Detail */}
        <div className="bg-white rounded-xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-800 mb-4">Answer</h3>
          {selectedQuestion ? (
            <div className="space-y-4">
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Question:</h4>
                <p className="text-gray-700">{selectedQuestion.question}</p>
              </div>
              <div>
                <h4 className="font-semibold text-gray-800 mb-2">Suggested Answer:</h4>
                <p className="text-gray-700 bg-gray-50 p-3 rounded-lg">{selectedQuestion.answer}</p>
              </div>
              <div className="flex gap-2">
                <button className="flex-1 bg-green-600 hover:bg-green-700 text-white py-2 rounded-lg font-medium">
                  👍 Got It
                </button>
                <button className="flex-1 bg-blue-600 hover:bg-blue-700 text-white py-2 rounded-lg font-medium">
                  Practice Again
                </button>
              </div>
            </div>
          ) : (
            <div className="text-center py-8 text-gray-500">
              <div className="text-4xl mb-4">💡</div>
              <p>Select a question to view the answer</p>
            </div>
          )}
        </div>
      </div>

      {/* Mock Interview Section */}
      <div className="bg-white rounded-xl shadow-lg p-6">
        <h3 className="text-xl font-bold text-gray-800 mb-4">Mock Interview Practice</h3>
        <div className="grid grid-cols-3 gap-6">
          <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-300 transition-colors">
            <div className="text-4xl mb-4">🎥</div>
            <h4 className="font-semibold text-gray-800 mb-2">Video Practice</h4>
            <p className="text-gray-600 text-sm mb-4">Record yourself answering questions</p>
            <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg font-medium">
              Start Practice
            </button>
          </div>
          
          <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-300 transition-colors">
            <div className="text-4xl mb-4">🤖</div>
            <h4 className="font-semibold text-gray-800 mb-2">AI Interview</h4>
            <p className="text-gray-600 text-sm mb-4">Practice with AI-powered interviewer</p>
            <button className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded-lg font-medium">
              Start AI Interview
            </button>
          </div>
          
          <div className="text-center p-6 border-2 border-dashed border-gray-300 rounded-xl hover:border-blue-300 transition-colors">
            <div className="text-4xl mb-4">📊</div>
            <h4 className="font-semibold text-gray-800 mb-2">Performance Analytics</h4>
            <p className="text-gray-600 text-sm mb-4">Track your improvement over time</p>
            <button className="bg-purple-600 hover:bg-purple-700 text-white px-4 py-2 rounded-lg font-medium">
              View Analytics
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default InterviewPrep;