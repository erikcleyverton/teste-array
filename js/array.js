//DECLARAR ARRAY
const numeros = [10, 50, 60, 300, 70, 900, 850]

console.log(numeros)

numeros[2] = 124

console.log(numeros[0])
console.log(numeros[1])
console.log(numeros[2])
console.log(numeros[3])
console.log(numeros[4])

for (i= 0; i < numeros.lenght; i++) {
   //console.log(numeros[i])
}

//FUNCAO DO ARRAY
//ADICIONAR ELEMENTO AO FINAL DOMARRAT
numeros.push(1502)

//ADICIONAR ELEMENTO NO INICIO DO ARRAY
numeros.unshift(2408)

numeros.forEach((elem, i)=>{

console.log(i, elem)
})

console.log('------------ DEPOIS DO SPLICE-------')
//FUNCAO SPLICE
//REMOVENDO ELEMENTOS A PARTIR DE UMA POSIÇÃO

numeros.splice(3,2)

//ADICIONAR ELEMENTOS

numeros.splice(4,0, 8888)

//SUBSTITUIR ELEMENTOS

numeros.splice(2, 1, 5555)



let cont = 0
for (let elem of numeros){
  cont++
  console.log(cont, elem)
}

numeros