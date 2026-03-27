const axios = require('axios')

exports.analyzeResume = async (text) => {
  try {
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo',
        messages: [
          {
            role: 'user',
            content: `
Act like an ATS system and HR expert.

Analyze this resume and return ONLY valid JSON with no extra text, no markdown, no backticks:

{
  "atsScore": number between 0-100,
  "suggestions": [array of 3-5 string suggestions],
  "improved": "brief improved summary string",
  "missingSkills": [array of missing skill strings],
  "strengths": [array of strength strings],
  "weaknesses": [array of weakness strings],
  "summaryFeedback": "2-3 sentence overall feedback string"
}

Resume:
${text}
            `,
          },
        ],
      },
      {
        headers: {
          Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
          'Content-Type': 'application/json',
          'HTTP-Referer': 'http://localhost:5000',
          'X-Title': 'AI Resume Analyzer',
        },
      }
    )

    const raw = response.data.choices[0].message.content
    // Extract JSON safely
    const start = raw.indexOf('{')
    const end   = raw.lastIndexOf('}') + 1
    const clean = raw.slice(start, end)
    const parsed = JSON.parse(clean)

    // Make sure atsScore exists
    if (!parsed.atsScore && parsed.score) {
      parsed.atsScore = parsed.score
    }

    return parsed

  } catch (error) {
    console.error('OpenRouter Error:', error.response?.data || error.message)
    return {
      atsScore:        0,
      suggestions:     ['Could not analyze resume. Please try again.'],
      improved:        text,
      missingSkills:   [],
      strengths:       [],
      weaknesses:      [],
      summaryFeedback: 'AI analysis failed. Please try again.',
    }
  }
}




// const axios = require('axios')

// exports.analyzeResume = async (text) => {
//   try {
//     const response = await axios.post(
//       'https://openrouter.ai/api/v1/chat/completions',
//       {
//         model: 'openai/gpt-3.5-turbo',
//         messages: [
//           {
//             role: 'user',
//             content: `
// Act as a highly advanced ATS (Applicant Tracking System) and senior HR recruiter with 10+ years of hiring experience.

// Analyze the resume deeply like a real ATS + recruiter.

// Return ONLY valid JSON. No markdown, no explanation, no extra text.

// Structure:

// {
//   "atsScore": number,

//   "overview": {
//     "candidateLevel": "Fresher | Mid-Level | Experienced",
//     "jobFit": "1-2 line role fit evaluation",
//     "summaryFeedback": "2-3 sentence feedback"
//   },

//   "competencies": {
//     "score": number,
//     "strengths": [],
//     "weaknesses": [],
//     "missingSkills": [],
//     "improvements": []
//   },

//   "information": {
//     "score": number,
//     "sectionsPresent": [],
//     "missingSections": [],
//     "actionWords": {
//       "used": true,
//       "examples": [],
//       "improvements": []
//     },
//     "buzzwords": {
//       "negative": [],
//       "improvements": []
//     },
//     "fillerWords": [],
//     "pronounsUsed": true
//   },

//   "presentation": {
//     "score": number,
//     "bulletPoints": "Good | Average | Poor",
//     "readability": "High | Medium | Low",
//     "atsFriendly": true,
//     "issues": [],
//     "improvements": []
//   },

//   "personalDetails": {
//     "score": number,
//     "phone": true,
//     "email": true,
//     "linkedin": true,
//     "portfolio": false,
//     "issues": []
//   },

//   "improvedSummary": "Write a strong ATS-optimized professional summary",

//   "finalSuggestions": []
// }

// Rules:
// - Be strict like real ATS
// - Scores must be realistic
// - Suggestions must be actionable
// - Output must be valid JSON only

// Resume:
// ${text}
//             `,
//           },
//         ],
//       },
//       {
//         headers: {
//           Authorization: `Bearer ${process.env.OPENROUTER_API_KEY}`,
//           'Content-Type': 'application/json',
//           'HTTP-Referer': 'http://localhost:5000',
//           'X-Title': 'AI Resume Analyzer',
//         },
//       }
//     )

//     const raw = response.data.choices[0].message.content

//     const parsed = safeJsonParse(raw)

//     return validateResponse(parsed, text)

//   } catch (error) {
//     console.error('OpenRouter Error:', error.response?.data || error.message)
//     return fallbackResponse(text)
//   }
// }

// //////////////////////////////
// // 🔧 SAFE JSON PARSER
// //////////////////////////////

// function safeJsonParse(raw) {
//   try {
//     return JSON.parse(raw)
//   } catch {
//     try {
//       const match = raw.match(/\{[\s\S]*\}/)
//       return match ? JSON.parse(match[0]) : null
//     } catch {
//       return null
//     }
//   }
// }

// //////////////////////////////
// // ✅ RESPONSE VALIDATOR
// //////////////////////////////

// function validateResponse(data, text) {
//   if (!data) return fallbackResponse(text)

//   return {
//     atsScore: data.atsScore || 50,

//     overview: {
//       candidateLevel: data?.overview?.candidateLevel || "Fresher",
//       jobFit: data?.overview?.jobFit || "Unable to determine",
//       summaryFeedback: data?.overview?.summaryFeedback || "Needs improvement"
//     },

//     competencies: {
//       score: data?.competencies?.score || 50,
//       strengths: data?.competencies?.strengths || [],
//       weaknesses: data?.competencies?.weaknesses || [],
//       missingSkills: data?.competencies?.missingSkills || [],
//       improvements: data?.competencies?.improvements || []
//     },

//     information: {
//       score: data?.information?.score || 50,
//       sectionsPresent: data?.information?.sectionsPresent || [],
//       missingSections: data?.information?.missingSections || [],
//       actionWords: {
//         used: data?.information?.actionWords?.used ?? false,
//         examples: data?.information?.actionWords?.examples || [],
//         improvements: data?.information?.actionWords?.improvements || []
//       },
//       buzzwords: {
//         negative: data?.information?.buzzwords?.negative || [],
//         improvements: data?.information?.buzzwords?.improvements || []
//       },
//       fillerWords: data?.information?.fillerWords || [],
//       pronounsUsed: data?.information?.pronounsUsed ?? false
//     },

//     presentation: {
//       score: data?.presentation?.score || 50,
//       bulletPoints: data?.presentation?.bulletPoints || "Average",
//       readability: data?.presentation?.readability || "Medium",
//       atsFriendly: data?.presentation?.atsFriendly ?? true,
//       issues: data?.presentation?.issues || [],
//       improvements: data?.presentation?.improvements || []
//     },

//     personalDetails: {
//       score: data?.personalDetails?.score || 50,
//       phone: data?.personalDetails?.phone ?? false,
//       email: data?.personalDetails?.email ?? false,
//       linkedin: data?.personalDetails?.linkedin ?? false,
//       portfolio: data?.personalDetails?.portfolio ?? false,
//       issues: data?.personalDetails?.issues || []
//     },

//     improvedSummary: data.improvedSummary || text.slice(0, 200),

//     finalSuggestions: data.finalSuggestions || [
//       "Improve formatting",
//       "Add measurable achievements",
//       "Optimize keywords"
//     ]
//   }
// }

// //////////////////////////////
// // 🚨 FALLBACK RESPONSE
// //////////////////////////////

// function fallbackResponse(text) {
//   return {
//     atsScore: 0,
//     overview: {
//       candidateLevel: "Unknown",
//       jobFit: "Analysis failed",
//       summaryFeedback: "Unable to analyze resume"
//     },
//     competencies: {
//       score: 0,
//       strengths: [],
//       weaknesses: [],
//       missingSkills: [],
//       improvements: []
//     },
//     information: {
//       score: 0,
//       sectionsPresent: [],
//       missingSections: [],
//       actionWords: { used: false, examples: [], improvements: [] },
//       buzzwords: { negative: [], improvements: [] },
//       fillerWords: [],
//       pronounsUsed: false
//     },
//     presentation: {
//       score: 0,
//       bulletPoints: "Poor",
//       readability: "Low",
//       atsFriendly: false,
//       issues: [],
//       improvements: []
//     },
//     personalDetails: {
//       score: 0,
//       phone: false,
//       email: false,
//       linkedin: false,
//       portfolio: false,
//       issues: []
//     },
//     improvedSummary: text.slice(0, 200),
//     finalSuggestions: ["Try again"]
//   }
// }