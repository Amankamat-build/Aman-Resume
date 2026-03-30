var tl= gsap.timeline();

tl
.to("#fs",{
    height:0,
    duration:2,
    ease:"Expo.inOut"
})
 
 .to("#elem",{
    height:"100%",
    duration:2,
    delay:-2,
    ease:"Expo.InOut"
})
.to("#white",{
    height:"100%",
    duration:2,
    delay:-1.7,
    ease:"Expo.InOut"
})
.to("#")