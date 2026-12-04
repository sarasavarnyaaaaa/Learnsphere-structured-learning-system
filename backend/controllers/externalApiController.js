// Curated educational quotes fallback pool if external service is offline or rate-limited
const EDUCATIONAL_FALLBACKS = [
  {
    quote: "Live as if you were to die tomorrow. Learn as if you were to live forever.",
    author: "Mahatma Gandhi",
    category: "Education & Lifelong Learning",
    source: "Savera Academic Archives (Offline Fallback)"
  },
  {
    quote: "Education is the most powerful weapon which you can use to change the world.",
    author: "Nelson Mandela",
    category: "Community Empowerment",
    source: "Savera Academic Archives (Offline Fallback)"
  },
  {
    quote: "Learning gives creativity, creativity leads to thinking, thinking provides knowledge, knowledge makes you great.",
    author: "Dr. A.P.J. Abdul Kalam",
    category: "Scientific Inquiry",
    source: "Savera Academic Archives (Offline Fallback)"
  },
  {
    quote: "The beautiful thing about learning is that no one can take it away from you.",
    author: "B.B. King",
    category: "Knowledge & Growth",
    source: "Savera Academic Archives (Offline Fallback)"
  }
];

/**
 * Universal HTTP GET helper using native fetch with timeout
 */
async function fetchWithTimeout(url, timeoutMs = 3500) {
  const controller = new AbortController();
  const id = setTimeout(() => controller.abort(), timeoutMs);

  try {
    const response = await fetch(url, {
      signal: controller.signal,
      headers: { 'Accept': 'application/json' }
    });
    clearTimeout(id);
    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }
    return await response.json();
  } catch (err) {
    clearTimeout(id);
    throw err;
  }
}

/**
 * @desc    Fetch educational daily quote from external API
 * @route   GET /api/external/quote
 * @access  Public
 */
const getEducationalQuote = async (req, res) => {
  const primaryApiUrl = process.env.EXTERNAL_API_URL || 'https://api.quotable.io/random?tags=education,inspirational';

  try {
    const data = await fetchWithTimeout(primaryApiUrl, 3500);

    if (data && data.content) {
      return res.status(200).json({
        success: true,
        source: 'Quotable External API (https://api.quotable.io)',
        data: {
          quote: data.content,
          author: data.author || 'Educator',
          category: data.tags ? data.tags.join(', ') : 'Education',
          fetchedAt: new Date().toISOString()
        }
      });
    }

    throw new Error('Unexpected response format from external API');
  } catch (err) {
    // Graceful error handling with educational fallback
    console.warn(`[External API] Primary quote API unavailable (${err.message}). Serving verified educational archive.`);
    const fallback = EDUCATIONAL_FALLBACKS[Math.floor(Math.random() * EDUCATIONAL_FALLBACKS.length)];

    return res.status(200).json({
      success: true,
      source: fallback.source,
      note: 'External network is offline or restricted. Displaying verified local educational citation.',
      data: {
        quote: fallback.quote,
        author: fallback.author,
        category: fallback.category,
        fetchedAt: new Date().toISOString()
      }
    });
  }
};

/**
 * @desc    Fetch daily STEM / Math Trivia fact for tutoring sessions
 * @route   GET /api/external/stem-fact
 * @access  Public
 */
const getStemFact = async (req, res) => {
  try {
    const data = await fetchWithTimeout('http://numbersapi.com/random/math?json', 3000);

    if (data && data.text) {
      return res.status(200).json({
        success: true,
        source: 'Numbers API (http://numbersapi.com)',
        data: {
          fact: data.text,
          number: data.number,
          type: 'Math Fact of the Day',
          fetchedAt: new Date().toISOString()
        }
      });
    }

    throw new Error('Unexpected response format');
  } catch (err) {
    return res.status(200).json({
      success: true,
      source: 'Savera STEM Repository (Offline Fallback)',
      data: {
        fact: "Zero was invented in ancient India by mathematician Aryabhata and revolutionized algebraic computation worldwide.",
        number: 0,
        type: 'Foundational Mathematics',
        fetchedAt: new Date().toISOString()
      }
    });
  }
};

module.exports = {
  getEducationalQuote,
  getStemFact
};
