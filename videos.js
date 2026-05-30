const videos =
document.querySelectorAll(".autoplay-video");

const observer =
new IntersectionObserver(

(entries)=>{

entries.forEach(entry=>{

if(entry.isIntersecting){

entry.target.play().catch(()=>{});

}
else{

entry.target.pause();

}

});

},

{
threshold:0.6
}

);

videos.forEach(video=>{

observer.observe(video);

});