async function gerarPeticao() {
  const relato = document.getElementById("relato").value;

  try {
    const response = await fetch("http://localhost:3000/gerar-peticao", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ relato })
    });

    // transforma a resposta em JSON
    const data = await response.json();

    // exibe o resultado
    document.getElementById("resultado").textContent = data.texto;
  } catch (err) {
    console.error("Erro ao gerar petição:", err);
    document.getElementById("resultado").textContent = "Erro ao gerar petição.";
  }
}
