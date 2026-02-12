let fighters = ["🐉", "🐥", "🐊","💩", "🦍", "🐢", "🐩", "🦭", "🦀", "🐝", "🤖", "🐘", "🐸", "🕷","🐆", "🦕", "🦁"]

let stageEl = document.getElementById("stage")
let fightButton = document.getElementById("fightButton")
let fighterArray =[]

fightButton.addEventListener("click", function() {
    // Challenge:
    // When the user clicks on the "Pick Fighters" button, pick two random 
    // emoji fighters and display them as i.e. "🦀 vs 🐢" in the "stage" <div>.
    let randomNumber1 = Math.floor(Math.random()*fighters.length)
    let randomNumber2 = Math.floor(Math.random()*fighters.length)
    fighterArray.push(fighters[randomNumber1])
    fighterArray.push(fighters[randomNumber2])
    stageEl.textContent = fighterArray[0] +" "  +"vs"+ " " + fighterArray[1]
    fighterArray=[]
    
})
