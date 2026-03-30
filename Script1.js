 function HomeToSpan(){

 document.querySelectorAll(".Home")
 .forEach(function(elem){
    let spanParent=document.createElement("span");
     let spanChild=document.createElement("span");

     spanParent.classList.add("parent");
     spanChild.classList.add("child");

     spanChild.innerHTML=elem.innerHTML;
     spanParent.appendChild (spanChild);

     elem.innerHTML="";
     elem.appendChild(spanParent);
 })
}
HomeToSpan();

// function splitHome(){
//   document.querySelectorAll(".Home").forEach((elem)=>{
//     let words = elem.textContent.trim().split(" ");
//     let clutter = "";

//     words.forEach((word)=>{
//       clutter += `<span class="parent"><span class="child">${word}</span></span> `;
//     });

//     elem.innerHTML = clutter;
//   });
// }
// splitHome();

var tl= gsap.timeline();

tl
.from(".Home .child",{
    y:"100%",
    opacity:1,
    scale:1.1,
    filter:"blur(10px)",
    duration: 1.2,
    stagger:0.06,
    ease:"power4.out"
})
.to("#profile img",{
    opacity:1,
    scale:1,
    filter:"blur(0px)",
    duration:3,
    ease:"power3.out"
},"<")
.to("h1",{
    opacity:0,
    duration:1,
    ease:"power2.out"
})
.to({},{
    duration:0.4
})
.to("#loader",{
    y:"-100%",
    scale:0.95,
    duration:1,
    ease:"power4.out"
})
.to("#blue",{
    height:"100%",
    top:0,
    duration:1,
    delay:-.3,
    stagger:0.2,
    ease:"power4.out "
})


.to("#blue",{
    height:"0%",
    top:0,
    duration:1,
    stagger:0.2,
    ease:"power4.out"
})