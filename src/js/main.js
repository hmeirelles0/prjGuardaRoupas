// Declaração de variáveis
let numFoto = 1;
let titulo = window.document.getElementById('classeDeRoupas');
const botaoQueChamou = localStorage.getItem('botaoQueChamou');
let botoes = ['BERMUDAS', 'BLUSAS ABOTOÁVEIS', 'BLUSAS COM ZÍPER', 'BLUSAS CORTA-VENTO', 'BLUSAS LEVES', 'BLUSAS MOLETOM', 'CALÇAS', 'CAMISETAS CASUAIS', 'CAMISETAS DE PRAIA', 'CAMISETAS DE TREINO', 'CAMISETAS NERD', 'CAMISETAS OVERSIZED', 'CAMISETAS POLO', 'CAMISETAS REGATAS', 'CUECAS', 'MEIAS', 'PIJAMAS', 'SHORTS DE PRAIA', 'SHORTS DE TREINO'];

function carregarImagem(classeRoupa, nomeArquivo) {
    const img = document.createElement('img');
    img.src = `../src/imgs/Henrique${classeRoupa}/${nomeArquivo}(${numFoto}).jpg`;

    img.onload = () => {
        document.getElementById('quadroRoupas').appendChild(img);
        numFoto++;
        carregarImagem(classeRoupa, nomeArquivo);
    };

    img.onerror = () => {
        console.log('Nenhuma imagem a mais. Parando.');
        numFoto = 1;
    };
}

switch (botaoQueChamou) {
    case "BERMUDAS":
        titulo.innerHTML = botoes[0] + ' DO HENRIQUE';        
        carregarImagem("Bermudas", "h-berm");
    break;


    case "BLUSAS ABOTOAVEIS":
        titulo.innerHTML = botoes[1] + ' DO HENRIQUE';        
        carregarImagem("BlusasAbotoaveis", "h-blu-botao");
    break;


    case "BLUSAS COM ZÍPER":
        titulo.innerHTML = botoes[2] + ' DO HENRIQUE';        
        carregarImagem("BlusasComZiper", "h-blu-ziper");
    break;


    case "BLUSAS CORTA-VENTO":
        titulo.innerHTML = botoes[3] + ' DO HENRIQUE';        
        carregarImagem("BlusasCortaVento", "h-blu-corta");
    break;


    case "BLUSAS LEVES":
        titulo.innerHTML = botoes[4] + ' DO HENRIQUE';        
        carregarImagem("BlusasLeves", "h-blu-leve");
    break;


    case "BLUSAS MOLETOM":
        titulo.innerHTML = botoes[5] + ' DO HENRIQUE';        
        carregarImagem("BlusasMoletom", "h-blu-moletom");
    break;


    case "CALCAS":
        titulo.innerHTML = botoes[6] + ' DO HENRIQUE';        
        carregarImagem("Calcas", "h-calca");
    break;


    case "CAMISETAS CASUAIS":
        titulo.innerHTML = botoes[7] + ' DO HENRIQUE';        
        carregarImagem("CamisetasCasuais", "h-cami-casual");
    break;


    case "CAMISETAS DE PRAIA":
        titulo.innerHTML = botoes[8] + ' DO HENRIQUE';        
        carregarImagem("CamisetasDePraia", "h-cami-praia");
    break;


    case "CAMISETAS DE TREINO":
        titulo.innerHTML = botoes[9] + ' DO HENRIQUE';        
        carregarImagem("CamisetasDeTreino", "h-cami-treino");
    break;


    case "CAMISETAS NERD":
        titulo.innerHTML = botoes[10] + ' DO HENRIQUE';        
        carregarImagem("CamisetasNerd", "h-nerd");
    break;


    case "CAMISETAS OVERSIZED ":
        titulo.innerHTML = botoes[11] + ' DO HENRIQUE';        
        carregarImagem("CamisetasOversized", "h-cami-over");
    break;


    case "CAMISETAS POLO":
        titulo.innerHTML = botoes[12] + ' DO HENRIQUE';        
        carregarImagem("CamisetasPolo", "h-polo");
    break;


    case "CAMISETAS REGATAS":
        titulo.innerHTML = botoes[13] + ' DO HENRIQUE';        
        carregarImagem("CamisetasRegatas", "h-cami-regata");
    break;


    case "CASACOS DE FRIO":
        titulo.innerHTML = botoes[14] + ' DO HENRIQUE';        
        carregarImagem("CasacosDeFrio", "h-casac-frio");
    break;


    case "CUECAS":
        titulo.innerHTML = botoes[15] + ' DO HENRIQUE';        
        carregarImagem("Cuecas", "h-cuecas");
    break;


    case "MEIAS":
        titulo.innerHTML = botoes[16] + ' DO HENRIQUE';        
        carregarImagem("Meias", "h-meias");
    break;


    case "PIJAMA":
        titulo.innerHTML = botoes[17] + ' DO HENRIQUE';        
        carregarImagem("Pijamas", "h-pijamas");
    break;


    case "SHORTS DE PRAIA":
        titulo.innerHTML = botoes[18] + ' DO HENRIQUE';        
        carregarImagem("ShortsDePraia", "h-shorts-praia");
    break;

    default:
        titulo.innerHTML = botoes[19] + ' DO HENRIQUE';
        carregarImagem("ShortsDeTreino", "h-shorts-treino");
}
