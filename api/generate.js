require('dotenv').config();
const express = require('express');
const cors = require('cors');
const OpenAI = require('openai');
const { SYSTEM_PROMPT } = require('../src/prompt');

const app = express();
app.use(cors());
app.use(express.json());
app.use(express.static('public'));

const openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });

/**
 * POST /api/generate
 * Generates a complete social media playbook for a hackathon project.
 *
 * Body:
 *   projectName    {string} required  - Name of the project
 *   whatItDoes     {string} required  - 1–2 sentence description of the project
 *   whoItsFor      {string} required  - Target audience
 *   techStack      {string} required  - Key technologies used
 *   teamBackground {string} optional  - Team background info
 *
 * Returns:
 *   playbook       {string} - Full markdown playbook
 *   sections       {object} - Parsed sections for structured use
 */
app.post('/api/generate', async (req, res) => {
  const { projectName, whatItDoes, whoItsFor, techStack, teamBackground } = req.body;

  // Validate required fields
  if (!projectName || !whatItDoes || !whoItsFor || !techStack) {
    return res.status(400).json({
      error: 'Missing required fields',
      required: ['projectName', 'whatItDoes', 'whoItsFor', 'techStack'],
      optional: ['teamBackground']
    });
  }

  if (!process.env.OPENAI_API_KEY) {
    return res.status(500).json({
      error: 'OPENAI_API_KEY is not configured',
      hint: 'Copy .env.example to .env and add your OpenAI API key'
    });
  }

  const userMessage = buildUserMessage({ projectName, whatItDoes, whoItsFor, techStack, teamBackground });

  try {
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: userMessage }
      ],
      temperature: 0.8,
      max_tokens: 4000
    });

    const playbook = completion.choices[0].message.content;

    return res.json({
      success: true,
      projectName,
      playbook,
      usage: completion.usage
    });

  } catch (err) {
    console.error('OpenAI error:', err.message);
    return res.status(500).json({
      error: 'Failed to generate playbook',
      details: err.message
    });
  }
});

/**
 * GET /api/health
 * Health check endpoint.
 */
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    skill: 'hackathon-social-playbook',
    version: '1.0.0',
    openai_configured: !!process.env.OPENAI_API_KEY
  });
});

function buildUserMessage({ projectName, whatItDoes, whoItsFor, techStack, teamBackground }) {
  return `Generate a complete hackathon social playbook for the following project:

**Project Name:** ${projectName}

**What it does:** ${whatItDoes}

**Who it's for:** ${whoItsFor}

**Tech Stack:** ${techStack}

**Team Background:** ${teamBackground || 'Not provided'}

Please generate a full, personalized social media playbook with all 5 sections: Core Story Angle, 4-Week Content Calendar, X Spaces & AMAs, Engagement Playbook, and First 5 Posts written out exactly as they should appear on X. End with a Quick Start Checklist.

Make every recommendation specific to this project's vertical and audience. Sound like a founder talking to another founder.`;
}

const PORT = process.env.PORT || 3001;
app.listen(PORT, () => {
  console.log(`✅ hackathon-social-playbook skill running on http://localhost:${PORT}`);
  console.log(`📡 POST http://localhost:${PORT}/api/generate`);
  console.log(`🩺 GET  http://localhost:${PORT}/api/health`);
});

module.exports = app;
