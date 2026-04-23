const botao = document.getElementById('btn-gerar');
const imagem = document.getElementById('livro-img');
const titulo = document.getElementById('livro-titulo');
const descricao = document.getElementById('livro-desc');

async function traduzirParaPortugues(texto) {
    if (!texto) return "Descrição não disponível.";
    try {
        const url = `https://api.mymemory.translated.net/get?q=${encodeURIComponent(texto)}&langpair=en|pt-BR`;
        const response = await fetch(url);
        const data = await response.json();
        return data.responseData.translatedText;
    } catch { return texto; }
}

async function carregarLivro() {
    titulo.innerText = "Buscando livro...";
    descricao.innerText = "Carregando...";
    // Imagem de carregamento temporária
    imagem.src = "https://via.placeholder.com/300x400?text=Carregando...";

    try {
        // Usando um tema de livros que costuma ter mais capas (Love)
        const response = await fetch('https://openlibrary.org/subjects/love.json?limit=50');
        const data = await response.json();
        
        const indiceAleatorio = Math.floor(Math.random() * data.works.length);
        const livro = data.works[indiceAleatorio];

        titulo.innerText = livro.title;

        // TENTA CARREGAR A IMAGEM
        if (livro.cover_id) {
            const novaUrl = `https://covers.openlibrary.org/b/id/${livro.cover_id}-L.jpg`;
            
            // Truque para testar se a imagem existe antes de mostrar
            const imgTeste = new Image();
            imgTeste.src = novaUrl;
            
            imgTeste.onload = () => {
                imagem.src = novaUrl;
            };
            
            imgTeste.onerror = () => {
                imagem.src = "https://via.placeholder.com/300x400?text=Capa+nao+Encontrada";
            };
        } else {
            imagem.src = "https://via.placeholder.com/300x400?text=Sem+Capa+no+Sistema";
        }

        const autores = livro.authors.map(a => a.name).join(', ');
        const resumo = `Escrito por: ${autores}.`;
        descricao.innerText = await traduzirParaPortugues(resumo);

    } catch (error) {
        titulo.innerText = "Erro ao conectar";
        descricao.innerText = "Tente clicar no botão novamente.";
    }
}

botao.addEventListener('click', carregarLivro);