export default function handler(request, response) {
  // Parse custom variables passed in the URL (default to 1 and 100 if empty)
  const min = parseInt(request.query.min) || 1;
  const max = parseInt(request.query.max) || 100;

  // Secure backend calculation
  const randomNumber = Math.floor(Math.random() * (max - min + 1)) + min;

  response.status(200).json({ result: randomNumber });
}
