gsap.from(".fade",{
    opacity:0,
    duration:2,
    repeat:-1,
    yoyo:true
});

gsap.from(".slide",{
    x:-100,
    duration:2,
    repeat:-1,
    yoyo:true
});

gsap.to(".rotate",{
    rotation:360,
    duration:2,
    repeat:-1
});

gsap.to(".scale",{
    scale:1.3,
    duration:1,
    repeat:-1,
    yoyo:true
});

gsap.from(".stagger",{
    y:-50,
    opacity:0,
    stagger:0.2,
    duration:1.5
});

gsap.to(".yoyo",{
    x:50,
    duration:1,
    repeat:-1,
    yoyo:true
});

gsap.to(".color",{
    backgroundColor:"#ff1493",
    duration:2,
    repeat:-1,
    yoyo:true
});