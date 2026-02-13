const { generateContent } = require('../services/ai.service');

exports.getAIReview = async (req, res) => {
    try {
        if (!req.body) {
            return res.status(400).json({ error: 'Request body is required' });
        }

        const code = req.body.code;

        if(!code) {
            return res.status(400).json({ error: 'code is required' });
        }

        const response = await generateContent(code);
        res.send(response);
    } catch (error) {
        console.error('Error:', error);
        res.status(500).json({ error: 'Internal server error' });
    }
};