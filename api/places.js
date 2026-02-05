// api/places.js - Vercel Serverless Function

export default async function handler(req, res) {
  // Enable CORS
  res.setHeader('Access-Control-Allow-Origin', '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type');

  // Handle preflight
  if (req.method === 'OPTIONS') {
    return res.status(200).end();
  }

  const { lat, lng, radius, apiKey } = req.query;

  if (!lat || !lng || !radius || !apiKey) {
    return res.status(400).json({ error: 'Missing required parameters' });
  }

  try {
    // Search for thrift/second-hand shops
    const keywords = ['thrift', 'consignment', 'vintage', 'antique', 'second hand', 'secondhand'];
    const keyword = keywords.join('|');
    
    const url = `https://maps.googleapis.com/maps/api/place/nearbysearch/json?location=${lat},${lng}&radius=${radius}&keyword=${encodeURIComponent(keyword)}&key=${apiKey}`;
    
    const response = await fetch(url);
    const data = await response.json();

    if (data.status !== 'OK' && data.status !== 'ZERO_RESULTS') {
      return res.status(500).json({ error: data.status, message: data.error_message });
    }

    // Filter to only include likely thrift/second-hand shops
    const filteredResults = (data.results || []).filter(place => {
      const name = place.name.toLowerCase();
      const types = place.types || [];
      
      return keywords.some(kw => name.includes(kw)) || 
             types.includes('store') || 
             types.includes('clothing_store') ||
             types.includes('home_goods_store');
    });

    return res.status(200).json({
      status: data.status,
      results: filteredResults
    });

  } catch (error) {
    console.error('Proxy error:', error);
    return res.status(500).json({ error: 'Server error', message: error.message });
  }
}
