let email = document.querySelector('.email')
let senha = document.querySelector('.senha')
let botao = document.querySelector('.botao')


function validarEmail(email){
    let emailValor = email.value.trim()

    if(emailValor === ''){
        document.querySelector('.erroEmail').textContent = 'email invalido'

        return false
    }
    else if(!emailValor.includes('@')){
        document.querySelector('.erroEmail').textContent = 'email invalido'

        return false
    }
    else if(!emailValor.includes('.com')){
        document.querySelector('.erroEmail').textContent = 'email invalido'

        return false
    }
    else {
        document.querySelector('.erroEmail').textContent = ''

        return true
    }
}

function validarSenha(senha){
    let senhaValor = senha.value.trim()

    if(senhaValor.length < 8){
        document.querySelector('.erroSenha').textContent = 'senha com minimo 8 caracteres'

        return false
    }
    else {
        document.querySelector('.erroSenha').textContent = ''

        return true
    }
}


email.addEventListener('input',()=>{
    validarEmail(email)
})
senha.addEventListener('input',()=>{
    validarSenha(senha)
})


botao.addEventListener('mouseover',(e)=>{
    e.preventDefault()
    if(!validarEmail(email) || !validarSenha(senha)){
        alert('preencha corretamente')
    }
    else{
        alert('validaçao com sucesso')
    }
})