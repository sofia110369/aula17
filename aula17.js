//const botao = document.getElementById("meuBoatao")
const botao = document.querySelector("#meuBotao")
const container = document.querySelector("#container")
botao.addEventListener("click", (e) =>{
    console.log("Clicou nop botao")
    const novoParagrafo = document.createElement("p")
    novoParagrafo.textContent = "Elemento criado!"
    container.appendChild(novoParagrafo)
})
