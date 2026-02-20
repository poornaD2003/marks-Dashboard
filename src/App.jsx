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
    setPapers((prev) => ({
      ...prev,
      [activeSubject]: []
    }))
  }

  function clearAllSubjects() {
    setPapers({
      agriculture: [],
      sinhala: [],
      bc: []
    })
  }

  const subjects = [
    { id: 'agriculture', name: 'Agriculture', color: 'bg-green-600' },
    { id: 'sinhala', name: 'Sinhala', color: 'bg-red-600' },
    { id: 'bc', name: 'BC', color: 'bg-yellow-600' }
  ]

  return (
    <div className="min-h-screen bg-gray-50 p-6">
      <div className="max-w-4xl mx-auto bg-white p-6 rounded shadow">
        <h1 className="text-2xl font-semibold mb-4">Subject ScoreBoard</h1>
        
        {/* Subject Buttons */}
        <div className="flex gap-2 mb-6">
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

        {/* Active Subject Indicator */}
        <div className="mb-4 p-3 bg-gray-50 rounded border-l-4 border-blue-500">
          <h2 className="text-lg font-medium">
            Active Subject: <span className="text-blue-600">
              {subjects.find(s => s.id === activeSubject)?.name}
            </span>
          </h2>
        </div>

        <InputForm onAdd={addPaper} activeSubject={activeSubject} />
        
        <div className="mt-6">
          <ScoreChart papers={papers[activeSubject]} subjectName={subjects.find(s => s.id === activeSubject)?.name} />
        </div>
        
        <div className="mt-4 flex gap-2">
          <button
            onClick={clearAll}
            className="px-4 py-2 bg-red-500 text-white rounded hover:bg-red-600"
          >
            Clear {subjects.find(s => s.id === activeSubject)?.name}
          </button>
          <button
            onClick={clearAllSubjects}
            className="px-4 py-2 bg-gray-500 text-white rounded hover:bg-gray-600"
          >
            Clear All Subjects
          </button>
        </div>
      </div>
    </div>
  )
}