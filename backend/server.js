const express = require("express")
const cors = require("cors")
const Database = require("better-sqlite3")
const axios = require("axios")
const rateLimit = require("express-rate-limit")


require("dotenv").config()
const GEMINI_API_KEY = process.env.GEMINI_API_KEY

const app = express()
app.use(cors())
app.use(express.json())
// RATE LIMITER
const limiter = rateLimit({
  windowMs: 60 * 1000, // 1 minute
  max: 10 // limit each IP to 10 requests
})

app.use("/api/", limiter)

// -----------------------------
// DATABASE
// -----------------------------
const db = new Database("journal.db")

db.prepare(`
CREATE TABLE IF NOT EXISTS journals (
id INTEGER PRIMARY KEY AUTOINCREMENT,
userId TEXT,
ambience TEXT,
text TEXT,
emotion TEXT,
keywords TEXT,
summary TEXT,
createdAt DATETIME DEFAULT CURRENT_TIMESTAMP
)
`).run()

// -----------------------------
// CREATE JOURNAL ENTRY
// -----------------------------
app.post("/api/journal", (req, res) => {

  const { userId, ambience, text } = req.body

  const stmt = db.prepare(
    "INSERT INTO journals (userId, ambience, text) VALUES (?, ?, ?)"
  )

  const result = stmt.run(userId, ambience, text)

  res.json({
    message: "Entry saved",
    id: result.lastInsertRowid
  })

})


// -----------------------------
// GET USER JOURNAL ENTRIES
// -----------------------------
app.get("/api/journal/:userId", (req, res) => {

  const rows = db.prepare(
    "SELECT * FROM journals WHERE userId=? ORDER BY createdAt DESC"
  ).all(req.params.userId)

  res.json(rows)

})


// -----------------------------
// AI ANALYZE JOURNAL ENTRY
// -----------------------------
app.post("/api/journal/analyze", async (req, res) => {

  const { text } = req.body
   const cached = db.prepare(
    "SELECT emotion, keywords, summary FROM journals WHERE text=? AND emotion IS NOT NULL"
  ).get(text)

  if (cached) {
    return res.json({
      emotion: cached.emotion,
      keywords: JSON.parse(cached.keywords),
      summary: cached.summary
    })
  }
  

  try {

    const prompt = `
Analyze this journal entry.

Return JSON only.

Format:
{
"emotion":"",
"keywords":[],
"summary":""
}

Text:
${text}
`

    const response = await axios.post(
      `https://generativelanguage.googleapis.com/v1beta/models/gemini-1.5-flash:generateContent?key=${GEMINI_API_KEY}`,
      {
        contents: [
          {
            parts: [{ text: prompt }]
          }
        ]
      }
    )

    const aiText =
      response.data.candidates[0].content.parts[0].text

    const parsed = JSON.parse(aiText)
    // SAVE ANALYSIS RESULT
db.prepare(`
UPDATE journals
SET emotion=?, keywords=?, summary=?
WHERE text=?
`).run(
  parsed.emotion,
  JSON.stringify(parsed.keywords),
  parsed.summary,
  text
)

res.json(parsed)

    res.json(parsed)

  } catch (error) {

    console.log("AI ERROR:", error.response?.data || error.message)

    // fallback if AI fails
    res.json({
      emotion: "calm",
      keywords: ["peace","nature"],
      summary: "User felt relaxed during the session"
    })

  }

})


// -----------------------------
// INSIGHTS API
// -----------------------------
app.get("/api/journal/insights/:userId", (req, res) => {

  const entries = db.prepare(
    "SELECT * FROM journals WHERE userId=?"
  ).all(req.params.userId)

  const totalEntries = entries.length

  const ambienceCount = {}
  const emotionCount = {}
  const keywords = []

  entries.forEach(e => {

    if (e.ambience) {
      ambienceCount[e.ambience] =
        (ambienceCount[e.ambience] || 0) + 1
    }

    if (e.emotion) {
      emotionCount[e.emotion] =
        (emotionCount[e.emotion] || 0) + 1
    }

    if (e.keywords) {
      try {
        const k = JSON.parse(e.keywords)
        keywords.push(...k)
      } catch {}
    }

  })

  const mostUsedAmbience =
    Object.keys(ambienceCount).sort(
      (a,b)=>ambienceCount[b]-ambienceCount[a]
    )[0]

  const topEmotion =
    Object.keys(emotionCount).sort(
      (a,b)=>emotionCount[b]-emotionCount[a]
    )[0]

  const recentKeywords = keywords.slice(-5)

  res.json({
    totalEntries,
    topEmotion,
    mostUsedAmbience,
    recentKeywords
  })

})


// -----------------------------
// START SERVER
// -----------------------------
const PORT = 3001

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})