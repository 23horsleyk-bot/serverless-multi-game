export default function handler(request, response) {
  const outcome = Math.random() < 0.5 ? "HEADS" : "TAILS";
  response.status(200).json({ result: outcome });
}
