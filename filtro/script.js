let lista = ['luiza','ludmila','silva','ryan', 'demar']

let ul = document.querySelector('ul')
let text = document.querySelector('.text')

lista.forEach(nome =>{
    let li = document.createElement('li')

    li.textContent = nome

    ul.append(li)
})

text.addEventListener('input',()=>{
    ul.innerHTML = ""
    let filtro = lista.filter(e => e.toLowerCase().includes(text.value.toLowerCase()))
    filtro.forEach(list =>{
        let li = document.createElement('li')

        li.textContent = list
    
        ul.append(li)

    })
})