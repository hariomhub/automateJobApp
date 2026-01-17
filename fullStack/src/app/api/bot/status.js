export default function handler(req, res) {
  if (req.method === "POST") {
    console.log("Bot Response:", req.body);

    return res.status(200).json({ ok: true });
  }
  res.status(405).end();
}
