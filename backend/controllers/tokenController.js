// controllers/tokenController.js
let tokensQueue = [];
let tokenCounter = 0;

// Generate a new token (NO SMS)
exports.generateToken = async (req, res) => {
  const { name, age, mobile } = req.body;

  if (!name || !age || !mobile) {
    return res.status(400).json({ message: "All fields are required" });
  }

  tokenCounter++;
  const token = { number: tokenCounter, name, age, mobile, status: "Waiting" };
  tokensQueue.push(token);

  // ✅ Only send a success message—no SMS text at all
  return res.status(201).json({
    message: "Token generated successfully",
    tokenNumber: token.number
  });
};

// Check status by token number
exports.getStatus = (req, res) => {
  const { number } = req.params;
  const token = tokensQueue.find(t => t.number == number);
  if (!token) {
    return res.status(404).json({ message: "Token not found" });
  }
  res.json({ token });
};

// Update status
exports.updateStatus = (req, res) => {
  const { number } = req.params;
  const { status } = req.body;

  const token = tokensQueue.find(t => t.number == number);
  if (!token) {
    return res.status(404).json({ message: "Token not found" });
  }

  token.status = status;
  res.json({ message: "Token updated", token });
};
