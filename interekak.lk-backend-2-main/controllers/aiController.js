// controllers/aiController.js
const axios = require('axios');

const getResumeSuggestions = async (req, res) => {
  const { resumeText } = req.body;
  const OPENAI_API_KEY = process.env.OPENAI_API_KEY; // Reads the key from .env

  if (!resumeText) {
    return res.status(400).json({ success: false, message: 'Resume text is required' });
  }
  if (!OPENAI_API_KEY) {
     console.error('OpenAI API key not found in .env'); // Log for debugging
     return res.status(500).json({ success: false, message: 'AI feature not configured correctly' });
  }

  try {
    const prompt = `Act as a helpful career advisor. Review the following resume text or bio and provide 3-5 specific, actionable suggestions for improvement. Focus on clarity, impact, and keywords relevant to internships. Format the feedback as a bulleted list:\n\n${resumeText}`;
    
    // Make the API call to OpenAI
    const response = await axios.post(
      'https://api.openai.com/v1/chat/completions', 
      {
        model: "gpt-3.5-turbo",      // Use a cost-effective model
        messages: [{ role: "user", content: prompt }],
        max_tokens: 250,            // Limit the length of the response
        temperature: 0.7,           // Balance creativity and factual response
      },
      {
        headers: { 
          'Authorization': `Bearer ${OPENAI_API_KEY}`,
          'Content-Type': 'application/json' 
        }
      }
    );

    // Extract the AI's response text
    const suggestions = response.data.choices[0]?.message?.content.trim() || "No suggestions available at this time.";

    // Send the suggestions back to the frontend
    res.status(200).json({ success: true, suggestions });

  } catch (error) {
    // Log detailed error information
    console.error('OpenAI API Error:', error.response ? JSON.stringify(error.response.data, null, 2) : error.message);
    res.status(500).json({ success: false, message: 'Failed to get AI suggestions due to an internal error.' });
  }
};

module.exports = { getResumeSuggestions };