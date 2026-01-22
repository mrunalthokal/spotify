console.log('Lets write Javascript');
let currentSong=new Audio();
let songs;
async function getSongs()
{
   let a=await fetch("http://127.0.0.1:5500/songs/")
   let response=await a.text();
  
   let div=document.createElement("div");
   div.innerHTML=response;
   let as =div.getElementsByTagName("a");
   let songs=[];
   for(let index=0;index<as.length;index++)
   {
     const element=as[index];
     if(element.href.endsWith(".mp3"))
     {
        songs.push(element.href);
     }
   }
   return songs;
 
}

const playMusic=(track,pause=false)=>
{
  currentSong.src="/songs/"+track
  if(!pause)
  {
     currentSong.play();
  }
  currentSong.play()
  play.src="pause.svg"
  document.querySelector(".songinfo").innerHTML=decodeURI(track)
  document.querySelector(".songtime").innerHTML="00:00 / 00:00"
}

async function main()
{
  
 let songs= await getSongs();
 playMusic(songs[0],true)
 let songUL=document.querySelector(".songList ul");
 for (const song of songs) 
 {
   songUL.innerHTMl+=songUL.innerHTML + `<li><img class="invert" src="music.svg" alt="">
                            <div class="info">
                                <div>${song.replaceAll("%20$"," ")} </div>
                                <div>Harry</div>
                            </div>
                            <div class="playnow">
                            <span>Play Now</span>
                            <img class="invert" src="play.svg " alt="">
                        </li>

   </li>`; 
 }

 Array.from(document.querySelector(".songList").getElementsByTagName("li")).forEach(e=>
 {
  e.addEventListener("click",element=>{

    console.log(e.querySelector(".info").firstElementChild.innerHTML)
    playMusic(e.querySelector(".info").firstElementChild.innerHTML.trim())
  })
  
 })

  play.addEventListener("click",()=>{
    if(currentSong.paused)
    {
       currentSong.play()
       play.src="pause.svg"
    }
    else
    {
      currentSong.pause()
      play.src="play.svg"
    }
  })

  currentSong.addEventListener("timeupdate",()=>{
    console.log(currentSong.currentTime,currentSong.duration);
    document.querySelector(".songtime").innerHTML=`${secondsToMinutesSeconds(currentSong.currentTime)}/${secondsToMinutesSeconds(currentSong.duration)}`
    document.querySelector(".circle").style.left=(currentSong.currentTime/currentSong.duration)*100+"%";
  })
  document.querySelector(".seekbar").addEventListener("click",e=>{
    let percent=(e.offsetX/e.target.getBoundingClientRect().width)*100;
    document.querySelector(".circle").style.left=percent+"%";
    currentSong.currentTime=((currentSong.duration)*percent)/100
  })

  document.querySelector(".hamburger").addEventListener("click",()=>{
    document.querySelector(".left").style.left="0"
  })

  previous.addEventListener("click",()=>{
    console.log("Previous clicked")
    let index=songs.indexOf(currentSong.src.split("/").slice(-1) [0])
    if((index+1)>length)
    {
       playMusic(songs[index+1])
    }
  })
}


main()