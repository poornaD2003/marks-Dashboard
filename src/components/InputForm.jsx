import React, { useState } from 'react'

export default function InputForm({ onAdd, activeSubject }) {
  const [name, setName] = useState('')
  const [marks, setMarks] = useState('')
  const [structureMarks, setStructureMarks] = useState('')
  const [essayMarks, setEssayMarks] = useState('')

  const subjectColors = {
    agriculture: 'green',
    sinhala: 'red',
    bc: 'yellow'
  }

  function submit(e) {
    e.preventDefault()
    const m = parseFloat(marks) || 0
    const sm = parseFloat(structureMarks) || 0
    const em = parseFloat(essayMarks) || 0
    
    if (!name.trim()) return
    
    onAdd({ 
      name: name.trim(), 
      marks: m,
      structureMarks: sm,
      essayMarks: em,
      subject: activeSubject,
      date: new Date().toISOString()
    })
    
    // Clear form
    setName('')
    setMarks('')
    setStructureMarks('')
    setEssayMarks('')
  }

  // Fixed: Using static color classes instead of dynamic
  const getButtonColor = () => {
    switch(activeSubject) {
      case 'agriculture': return 'bg-green-600 hover:bg-green-700'
      case 'sinhala': return 'bg-red-600 hover:bg-red-700'
      case 'bc': return 'bg-yellow-600 hover:bg-yellow-700 text-gray-900'
      default: return 'bg-blue-600 hover:bg-blue-700'
    }
  }

  return (
    <form onSubmit={submit} className="grid grid-cols-1 gap-2 sm:gap-3">
      {/* Paper Name - Full width on all devices */}
      <input
        className="border p-2 sm:p-3 rounded text-sm sm:text-base"
        placeholder="Paper name (e.g., Midterm Exam)"
        value={name}
        onChange={(e) => setName(e.target.value)}
        required
      />
      
      {/* Marks Inputs - Stack on mobile, grid on desktop */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-2 sm:gap-3">
        <input
          className="border p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="MCQ Marks (0-100)"
          value={marks}
          onChange={(e) => setMarks(e.target.value)}
          type="number"
          min="0"
          max="100"
          step="0.1"
        />
        <input
          className="border p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Structure Marks"
          value={structureMarks}
          onChange={(e) => setStructureMarks(e.target.value)}
          type="number"
          min="0"
          max="100"
          step="0.1"
        />
        <input
          className="border p-2 sm:p-3 rounded text-sm sm:text-base"
          placeholder="Essay Marks"
          value={essayMarks}
          onChange={(e) => setEssayMarks(e.target.value)}
          type="number"
          min="0"
          max="100"
          step="0.1"
        />
      </div>
      
      {/* Submit Button */}
      <div className="mt-2">
        <button 
          type="submit" 
          className={`w-full sm:w-auto px-4 sm:px-6 py-2 sm:py-3 ${getButtonColor()} text-white rounded transition-colors text-sm sm:text-base font-medium`}
        >
          ➕ Add Paper to {activeSubject.charAt(0).toUpperCase() + activeSubject.slice(1)}
        </button>
      </div>

      {/* Helper text for mobile */}
      <p className="text-xs text-gray-500 sm:hidden mt-1">
        Enter marks (0-100) for each category
      </p>
    </form>
  )
}