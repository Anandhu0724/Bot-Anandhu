export default async function handler(req, res) {
  if (req.method === "POST") {
    try {
      await bot.handleUpdate(req.body);
    } catch (err) {
      console.error("Webhook error:", err.message);
    }
    return res.status(200).send("OK");
  }
  return res.status(200).send("Azazel webhook is live!");
}