const lista = ['ana','luiza','ryan','luany','demar']
const pesquisa = document.querySelector("input")

lista.forEach(li => {
    const lis = document.createElement("li")

    lis.textContent = li

    document.querySelector("ul").append(lis)

})

pesquisa.addEventListener("input",() => {
    document.querySelector("ul").innerHTML = ''
    let filtro = lista.filter(e => e.toLowerCase().includes(pesquisa.value.toLowerCase()))

    filtro.forEach(li => {
        const lis = document.createElement("li")
    
        lis.textContent = li
    
        document.querySelector("ul").append(lis)
    
    })
})