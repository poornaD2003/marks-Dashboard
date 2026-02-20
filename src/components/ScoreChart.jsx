import React from 'react'
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  BarElement,
  Title,
  Tooltip,
  Legend,
} from 'chart.js'
import { Bar } from 'react-chartjs-2'

ChartJS.register(
  CategoryScale, 
  LinearScale, 
  BarElement, 
  Title, 
  Tooltip, 
  Legend
)

function calculateTotal(paper) {
    const m = parseFloat(paper.marks) || 0
    const sm = parseFloat(paper.structureMarks) || 0
    const em = parseFloat(paper.essayMarks) || 0
    return m + sm + em
}

export default function ScoreChart({ papers, subjectName }) {
  const labels = papers.map((p) => p.name)
  
  const subjectColors = {
    agriculture: {
      marks: 'rgba(34, 197, 94, 0.7)',
      structure: 'rgba(74, 222, 128, 0.7)',
      essay: 'rgba(134, 239, 172, 0.7)'
    },
    sinhala: {
      marks: 'rgba(239, 68, 68, 0.7)',
      structure: 'rgba(248, 113, 113, 0.7)',
      essay: 'rgba(252, 165, 165, 0.7)'
    },
    bc: {
      marks: 'rgba(234, 179, 8, 0.7)',
      structure: 'rgba(250, 204, 21, 0.7)',
      essay: 'rgba(253, 224, 71, 0.7)'
    }
  }

  const colors = subjectName ? subjectColors[subjectName.toLowerCase()] : subjectColors.agriculture

  const data = {
    labels,
    datasets: [
      {
        label: 'MCQ',
        data: papers.map((p) => p.marks),
        backgroundColor: colors.marks,
        barPercentage: 0.8,
        categoryPercentage: 0.9,
      },
      {
        label: 'Structure',
        data: papers.map((p) => p.structureMarks),
        backgroundColor: colors.structure,
        barPercentage: 0.8,
        categoryPercentage: 0.9,
      },
      {
        label: 'Essay',
        data: papers.map((p) => p.essayMarks),
        backgroundColor: colors.essay,
        barPercentage: 0.8,
        categoryPercentage: 0.9,
      }
    ],
  }

  const totals = papers.map(paper => calculateTotal(paper))
  const maxTotal = Math.max(...totals, 0)
  const yAxisMax = Math.ceil(maxTotal / 10) * 10 + 10

  const options = {
    responsive: true,
    maintainAspectRatio: false,
    plugins: {
      legend: { 
        position: 'top',
        labels: {
          boxWidth: 12,
          padding: 10,
          font: {
            size: window.innerWidth < 640 ? 10 : 12
          }
        }
      },
      title: { 
        display: true, 
        text: `${subjectName || 'Subject'} - Marks per Paper`,
        font: { 
          size: window.innerWidth < 640 ? 14 : 16 
        },
        padding: {
          top: 10,
          bottom: 20
        }
      },
      tooltip: {
        backgroundColor: 'white',
        titleColor: '#1f2937',
        bodyColor: '#4b5563',
        borderColor: '#e5e7eb',
        borderWidth: 1,
        callbacks: {
          label: function(context) {
            let label = context.dataset.label || '';
            if (label) {
              label += ': ';
            }
            if (context.parsed.y !== null) {
              label += context.parsed.y;
            }
            return label;
          },
          afterBody: function(context) {
            const paperIndex = context[0].dataIndex;
            const paper = papers[paperIndex];
            if (paper) {
              const total = calculateTotal(paper);
              return [`Total: ${total}`];
            }
            return [];
          }
        }
      }
    },
    scales: {
      y: { 
        beginAtZero: true, 
        max: yAxisMax,
        title: {
          display: true,
          text: 'Marks',
          font: {
            size: window.innerWidth < 640 ? 10 : 12
          }
        },
        ticks: {
          stepSize: 10,
          font: {
            size: window.innerWidth < 640 ? 8 : 10
          }
        }
      },
      x: {
        ticks: {
          callback: function(value, index, values) {
            const paper = papers[index]
            if (paper) {
              const total = calculateTotal(paper)
              // On mobile, show only total, on desktop show both
              if (window.innerWidth < 640) {
                return [`${paper.name.substring(0, 8)}...`, `T:${total}`]
              }
              return [paper.name, `Total: ${total}`]
            }
            return value
          },
          font: {
            size: window.innerWidth < 640 ? 8 : 11,
            lineHeight: 1.2
          },
          maxRotation: window.innerWidth < 640 ? 0 : 0,
          minRotation: 0
        }
      }
    },
  }

  const average = papers.length 
    ? (totals.reduce((sum, total) => sum + total, 0) / papers.length).toFixed(2) 
    : '-'
  const highest = papers.length ? Math.max(...totals) : '-'
  const lowest = papers.length ? Math.min(...totals) : '-'

  return (
    <div>
      {/* Statistics Cards - Responsive Grid */}
      <div className="grid grid-cols-3 gap-2 sm:gap-4 mb-4">
        <div className="bg-blue-50 p-2 sm:p-3 rounded text-center">
          <div className="text-xs sm:text-sm text-gray-600">Average</div>
          <div className="text-base sm:text-xl font-bold text-blue-700">{average}</div>
        </div>
        <div className="bg-green-50 p-2 sm:p-3 rounded text-center">
          <div className="text-xs sm:text-sm text-gray-600">Highest</div>
          <div className="text-base sm:text-xl font-bold text-green-700">{highest}</div>
        </div>
        <div className="bg-red-50 p-2 sm:p-3 rounded text-center">
          <div className="text-xs sm:text-sm text-gray-600">Lowest</div>
          <div className="text-base sm:text-xl font-bold text-red-700">{lowest}</div>
        </div>
      </div>

      {/* Papers Count - Hidden on mobile (shown in footer) */}
      <div className="hidden sm:block mb-3 text-sm text-gray-600">
        Total Papers: {papers.length}
      </div>

      {/* Chart Container with responsive height */}
      <div style={{ height: window.innerWidth < 640 ? '300px' : '400px' }}>
        {papers.length > 0 ? (
          <Bar options={options} data={data} />
        ) : (
          <div className="text-center py-8 sm:py-12 text-gray-500 border-2 border-dashed rounded">
            <p className="text-sm sm:text-base">
              No papers added for {subjectName} yet.
            </p>
            <p className="text-xs sm:text-sm mt-2">
              Add papers using the form above
            </p>
          </div>
        )}
      </div>

      {/* Mobile Paper Count (visible only on mobile) */}
      {papers.length > 0 && (
        <div className="sm:hidden mt-3 text-center text-xs text-gray-500">
          Total: {papers.length} paper{papers.length !== 1 ? 's' : ''}
        </div>
      )}
    </div>
  )
}