const btns=document.querySelectorAll('.button')
const your=document.querySelector('#your')
const computer=document.querySelector('#computer')
const result=document.querySelector('.results')
const reset=document.querySelector('.reset')

 let PlayerScore=0
let ComputerScore=0

for(const button of btns){
   
   button.addEventListener('click',()=>{
   
   const random=Math.floor(Math.random()*3)+1
   const choices=['','👊','📄','✂️']
   const cmtChoice=choices[random]
  
   
   if(button.textContent==cmtChoice){
    console.log("Its a tie")
   }
 else if (
  (button.textContent === "👊" && cmtChoice === "✂️") ||
  (button.textContent === "✂️" && cmtChoice === "📄") ||
  (button.textContent === "📄" && cmtChoice === "👊")
) {

PlayerScore=PlayerScore+1
your.textContent=PlayerScore
result.textContent=`you win ${button.textContent} beats ${cmtChoice}`
 }
 else{
    ComputerScore=ComputerScore+1
    computer.textContent=ComputerScore
    result.textContent=`computer win ${cmtChoice} beats ${button.textContent}`
 }
   }
   )}

reset.addEventListener('click',()=>{
    PlayerScore=0;
    ComputerScore=0;
    your.textContent=0
    computer.textContent=0
    result.textContent=""
    
})