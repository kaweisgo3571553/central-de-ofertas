module.exports = (req, res) => {
  res.status(200).json({
    sistema: "Central de Ofertas",
    status: "Online",
    mensagem: "Função funcionando corretamente!"
  });
};
