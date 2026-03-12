const playerName=[]
const strat= document.getElementById("click")
const input=document.getElementById("name")
document.getElementById("questions").style.display = "none"
//جزء ادخال الاسم 
strat.addEventListener("click",()=>{
  const player = input.value
  if (player === "") {
        alert("Please enter your name!")
        return
      }
  playerName.push(player)
  console.log(playerName)
  input.value = ""
  //جزء اخفاء التسجيل وظهور سؤال واحد عشوائياً
  const R = document.getElementById("registration")
  R.style.display = "none"
  document.getElementById("questions").style.display = "block"
})

const player= document.getElementById("name")
player.addEventListener("keydown",(Event)=>{
  if(Event.key === "Enter"){
    const pn =player.value
    if (player === "") {
        alert("Please enter your name!")
        return
      }
    playerName.push(pn)
    console.log(playerName)
    player.value = ""
    //جزء اخفاء التسجيل وظهور سؤال واحد عشوائياً
    const R = document.getElementById("registration")
    R.style.display = "none"
    document.getElementById("questions").style.display = "block"
  }
})

//بدي اعمل الاسئلة ب array عشان اقدر اتعامل معهم بقصة اختيارهم عشوائياًولانو اغلب الاسئلة بنطبق عليهم نفس الاشي الا سؤال
const questions = document.querySelectorAll(".q")
questions.forEach((q)=>{
  q.style.display = "none"
})

let random = Math.floor(Math.random()*questions.length)
questions[random].style.display = "block"
let next = document.querySelectorAll(".next-q")
let counter = 1
let score = 0

function checkAnswer(q){
    const ans = q.querySelector("input[type=radio]:checked")
    if (ans && ans.value.replace(".", "") === q.dataset.answer) {
        score++
    }
}

let qArray = Array.from(questions)

next.forEach((nextq)=>{
  nextq.addEventListener("click",()=>{
    checkAnswer(qArray[random])
    qArray[random].style.display = "none"
    // remove answered Qs
    qArray.splice(random,1)

    counter++
    document.getElementById("counter").textContent = `Question ${counter}/10`
    if(counter >= 10){
      document.getElementById("questions").style.display = "none"
      document.getElementById("result").style.display = "block"
      document.getElementById("finalScore").textContent = `Your Score: ${score}/10`
      document.getElementById("playerResult").textContent = `${playerName[0]}!`
      return
    }
    random = Math.floor(Math.random()*qArray.length)
    console.log
    qArray[random].style.display = "block"

    
  })
})
