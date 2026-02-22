var aud1 = new Audio('Sounds/C.mp3')
var aud2 = new Audio('Sounds/D.mp3')
var aud3 = new Audio('Sounds/A.mp3')
var aud4 = new Audio('Sounds/B.mp3')
var aud5 = new Audio('Sounds/G.mp3')
var aud6 = new Audio('Sounds/A.mp3')
var aud7 = new Audio('Sounds/B.mp3')

var C = document.querySelector('#C')
var D = document.querySelector('#D')
var E = document.querySelector('#E')
var F = document.querySelector('#F')
var G = document.querySelector('#G')
var A = document.querySelector('#A')
var B = document.querySelector('#B')
var C1 = document.querySelector('#C1')
var D1= document.querySelector('#D1')
var E1= document.querySelector('#E1')
var F1= document.querySelector('#F1')
var G1= document.querySelector('#G1')
var A1 = document.querySelector('#A1')
var B1 = document.querySelector('#B1')

C.addEventListener('click' , function(){
 
    aud1.currentTime = 0;
    aud1.play();
})

D.addEventListener('click' , function(){
    aud2.currentTime = 0;
    aud2.play();
})

E.addEventListener('click' , function(){
    aud3.currentTime = 0;
    aud3.play();
})

F.addEventListener('click' , function(){
    aud4.currentTime = 0;
    aud4.play();
})

G.addEventListener('click' , function(){
    aud5.currentTime = 0;
    aud5.play();
})
A.addEventListener('click' , function(){
    aud6.currentTime = 0;
    aud6.play();
})
B.addEventListener('click' , function(){
    aud7.currentTime = 0;
    aud7.play();
})
C1.addEventListener('click' , function(){
    aud1.currentTime = 0;
    aud1.play();
})

D1.addEventListener('click' , function(){
    aud2.currentTime = 0;
    aud2.play();
})

E1.addEventListener('click' , function(){
    aud3.currentTime = 0;
    aud3.play();
})

F1.addEventListener('click' , function(){
    aud4.currentTime = 0;
    aud4.play();
})

G1.addEventListener('click' , function(){
    aud5.currentTime = 0;
    aud5.play();
})
A1.addEventListener('click' , function(){
    aud6.currentTime = 0;
    aud6.play();
})
B1.addEventListener('click' , function(){
    aud7.currentTime = 0;
    aud7.play();
})

document.body.addEventListener('keydown' , function(keys){
    if(keys.code === 'KeyA')
       setTimeout(()=>{
      A.style.scale = '0.95'
    },200) ;
    setTimeout(()=>{
        A.style.scale = '1'
    },500)
        aud1.play();
})










