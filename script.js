var li1 = document.getElementById('l1')
var li2 = document.getElementById('l2')
var li3 = document.getElementById('l3')

const nomes = ['ana', 'paula', 'tania']


function listarNomes() {
    alert(nomes)
    li1.innerHTML=nomes[0].toUpperCase()
    li2.innerHTML=nomes[1]
    li3.innerHTML=nomes[2]
    
}

