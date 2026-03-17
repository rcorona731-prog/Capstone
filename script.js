let players=[]
let currentPlayer=0

const truths=[
"What's your biggest regret in life",
"Have you ever lied to a friend?",
"What is your most embarrassing moment?",
"Who was your first crush?",
"What secret have you never told anyone?",
"What is your weirdest habit?",
"What is something you're glad your parents don't know?",
"If you could switch lives with someone, who would it be?"
]

const dares=[
"Act gay until the next round.",
"Sing a song loudly.",
"Dump the entire trash on your head.",
"Do your best animal impression.",
"Let someone see your search history from your phone.",
"Speak in a british accent for the next round.",
"Do a silly walk across the room.",
"Tell a joke until someone laughs."
]

function getPlayers(){
let input = document.getElementById("playerInput").value
players = input.split(",").map(p => p.trim()).filter(p => p!="")
}

function nextPlayer(){

getPlayers()

if(players.length === 0){
document.getElementById("playerName").innerText="Add players first!"
}

currentPlayer=(currentPlayer +1) % players.length
document.getElementById("playerName").innerText="Player: "+ players[currentPlayer]

document.getElementById("task").innerText="Choose Truth or Dare"
}

function getTruth(){

getPlayers()

if(players.length===0){
document.getElementById("playerName").innerText="Add players first!"
return
}

document.getElementById("playerName").innerText="Player: "+ players[currentPlayer]

let random=truths[Math.floor(Math.random()*truths.length)]

document.getElementById("task").innerText=random

}

function getDare(){

getPlayers()

if(players.length===0){
document.getElementById("playerName").innerText="Add players first!"
return
}

document.getElementById("playerName").innerText="Player: "+ players[currentPlayer]

let random=dares[Math.floor(Math.random()*dares.length)]

document.getElementById("task").innerText=random

}



// function resetBtn(){
//     document.getElementById('reset').innerHTML = resetButton
// }
// const resetButton = document.getElementById('reset');
