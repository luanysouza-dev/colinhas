let imagens = [
    {
      nome: "Imagem - 01",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSVIOcB2Y_5GdRXMdxas_8eOVolqRgtjYTg2srvtWopc8Yqy_r6Kd8TJkHN&s=10",
      descricao: "Paisagem natural com montanhas, céu azul e vegetação exuberante."
    },
    {
      nome: "Imagem - 02",
      url: "https://cdn.pixabay.com/photo/2016/11/22/23/53/starfish-1851289_1280.jpg",
      descricao: "Estrela-do-mar sobre a areia de uma praia próxima ao mar."
    },
    {
      nome: "Imagem - 03",
      url: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcTzzUwpixxKL7jG2qAzddSBgUXrWVDUfKyV-iAptnvZrNy_4ny2HobLWuXI&s=10",
      descricao: "Vista de uma praia tropical com águas cristalinas e coqueiros."
    }
];
const fundo = document.querySelector(".fundo");
const modal = document.querySelector(".modal");
imagens.forEach(imagem => {
    const img = document.createElement("img");
    img.src = imagem.url;
    document.querySelector(".imagens").append(img);

    img.addEventListener("click",() => {
        fundo.classList.toggle("active");
        modal.querySelector("img").src = imagem.url
        modal.querySelector("div h1").textContent = imagem.nome
        modal.querySelector("div p").textContent = imagem.descricao
    })
})
modal.querySelector("button").addEventListener("click",()=>{
    fundo.classList.toggle("active");
})