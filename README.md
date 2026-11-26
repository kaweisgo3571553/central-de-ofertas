module.exports = async (req, res) => {
  try {
    if (req.query.key !== process.env.TEST_SECRET) {
      return res.status(401).json({ erro: "Acesso não autorizado" });
    }

    const resposta = await fetch(
      `https://api.telegram.org/bot${process.env.TELEGRAM_BOT_TOKEN}/sendMessage`,
      {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          chat_id: process.env.TELEGRAM_CHANNEL_ID,
          text: "🚀 Central de Ofertas está funcionando! Nosso primeiro teste de publicação."
        })
      }
    );

    const resultado = await resposta.json();
    return res.status(resposta.ok ? 200 : 500).json(resultado);
  } catch (erro) {
    return res.status(500).json({ erro: "Falha no envio" });
  }
};
