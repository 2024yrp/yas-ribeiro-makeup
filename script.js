function agendar() {
    const mensagem = encodeURIComponent(
        "Olá Yasmin! Gostaria de agendar um horário de maquiagem 💄✨"
    );
    window.location.href = `https://wa.me/5514996471803?text=${mensagem}`;
}