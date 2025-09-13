let timer=null
let starttime=0
let elapisedtime=0
let isrunning=false
let watch=document.getElementById("clock")
function update(){
      const currenttime=Date.now()/1000
elapisedtime=currenttime-starttime
let hours=Math.floor(elapisedtime/3600).toString().padStart(2,0)
let min=Math.floor((elapisedtime%3600)/60).toString().padStart(2,0)
let sec=Math.floor(elapisedtime%60).toString().padStart(2,0)
watch.textContent=`${hours}h: ${min}m: ${sec}s`


}
function start(){
   if(!isrunning){
    starttime=(Date.now())/1000 - elapisedtime;
timer=setInterval(update,1000) 
isrunning=true
    
}
}
function stop(){
    if(isrunning){
        clearInterval(timer)
        elapisedtime=(Date.now())/1000-starttime
        isrunning=false;
    }
}
function reset(){
    clearInterval(timer)
        starttime=0
elapisedtime=0
 isrunning=false
 watch.textContent="00:00:00"
}








let startt=document.getElementById("start")
let stopp=document.getElementById("stop")
let resett=document.getElementById("reset")
stopp.addEventListener("click",stop)
startt.addEventListener("click",start)
resett.addEventListener("click",reset)