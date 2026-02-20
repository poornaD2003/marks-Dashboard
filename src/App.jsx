import React, { useState, useEffect } from 'react'
import InputForm from './components/InputForm'
import ScoreChart from './components/ScoreChart'

export default function App() {
  const [papers, setPapers] = useState({
    agriculture: [],
    sinhala: [],
    bc: []
  })
  const [activeSubject, setActiveSubject] = useState('agriculture')
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)

  // Load data from localStorage when component mounts
  useEffect(() => {
    const savedPapers = localStorage.getItem('subjectPapers')
    if (savedPapers) {
      try {
        setPapers(JSON.parse(savedPapers))
      } catch (error) {
        console.error('Error loading saved papers:', error)
      }
    }
  }, [])

  // Save data to localStorage whenever papers change
  useEffect(() => {
    localStorage.setItem('subjectPapers', JSON.stringify(papers))
  }, [papers])

  function addPaper(p) {
    setPapers((prev) => ({
      ...prev,
      [activeSubject]: [...prev[activeSubject], p]
    }))
  }

  function clearAll() {
    if (window.confirm(`Clear all ${activeSubject} papers?`)) {
      setPapers((prev) => ({
        ...prev,
        [activeSubject]: []
      }))
    }
  }

  function clearAllSubjects() {
    if (window.confirm('Clear ALL subjects data?')) {
      setPapers({
        agriculture: [],
        sinhala: [],
        bc: []
      })
    }
  }

  const subjects = [
    { id: 'agriculture', name: 'Agriculture', color: 'bg-green-600' },
    { id: 'sinhala', name: 'Sinhala', color: 'bg-red-600' },
    { id: 'bc', name: 'BC', color: 'bg-yellow-600' }
  ]

  const currentSubject = subjects.find(s => s.id === activeSubject)

  return (
    <div className="min-h-screen bg-gray-50 p-3 sm:p-6">
      <div className="max-w-4xl mx-auto bg-white p-4 sm:p-6 rounded shadow">
        {/* Header with Mobile Title */}
        <div className="flex items-center justify-between mb-4">
          <h1 className="text-xl sm:text-2xl font-semibold">Subject ScoreBoard</h1>
          
          {/* Mobile Subject Selector Dropdown (visible only on mobile) */}
          <div className="block sm:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              className="px-3 py-2 bg-blue-500 text-white rounded text-sm"
            >
              {currentSubject?.name} ▼
            </button>
          </div>
        </div>
        
        {/* Subject Buttons - Hidden on mobile, shown on desktop */}
        <div className="hidden sm:flex gap-2 mb-6 flex-wrap">
          {subjects.map((subject) => (
            <button
              key={subject.id}
              onClick={() => setActiveSubject(subject.id)}
              className={`px-4 py-2 rounded text-white transition-all ${
                activeSubject === subject.id 
                  ? subject.color + ' ring-2 ring-offset-2 ring-gray-400' 
                  : 'bg-gray-400 hover:bg-gray-500'
              }`}
            >
              {subject.name}
            </button>
          ))}
        </div>

        {/* Mobile Subject Menu Dropdown */}
        {mobileMenuOpen && (
          <div className="sm:hidden mb-4 bg-white border rounded shadow-lg">
            {subjects.map((subject) => (
              <button
                key={subject.id}
                onClick={() => {
                  setActiveSubject(subject.id)
                  setMobileMenuOpen(false)
                }}
                className={`w-full text-left px-4 py-3 border-b last:border-b-0 ${
                  activeSubject === subject.id 
                    ? subject.color + ' text-white' 
                    : 'hover:bg-gray-50'
                }`}
              >
                {subject.name}
              </button>
            ))}
          </div>
        )}

        {/* Active Subject Indicator */}
        <div className="mb-4 p-3 bg-gray-50 rounded border-l-4 border-blue-500">
          <h2 className="text-base sm:text-lg font-medium">
            Active Subject: <span className="text-blue-600">
              {currentSubject?.name}
            </span>
          </h2>
        </div>

        <InputForm onAdd={addPaper} activeSubject={activeSubject} />
        
        <div className="mt-6 overflow-x-auto">
          <ScoreChart papers={papers[activeSubject]} subjectName={currentSubject?.name} />
        </div>
        
        {/* Responsive Button Container */}
        <div className="mt-4 flex flex-col sm:flex-row gap-2">
          <button
            onClick={clearAll}
            className="w-full sm:w-auto px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600 text-sm sm:text-base"
          >
            Clear {currentSubject?.name}
          </button>
          <button
            onClick={clearAllSubjects}
            className="w-full sm:w-auto px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600 text-sm sm:text-base"
          >
            Clear All Subjects
          </button>
        </div>

        {/* Paper Count for Mobile */}
        <div className="mt-3 text-center sm:hidden text-sm text-gray-600">
          Total Papers: {papers[activeSubject].length}
        </div>
      </div>
    </div>
  )
}