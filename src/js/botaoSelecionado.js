function clicouBotao() {
    let botaoQueChamou = event.target;
    localStorage.setItem('botaoQueChamou', botaoQueChamou.value);
}