// SCROLL SUAVE -> ANIMAÇÃO COM ROLAGEM

gsap.registerPlugin(ScrollTrigger, ScrollSmoother, SplitText);

ScrollSmoother.create({
    smooth: 2,
    effects: true
}
);

function animarPagina(){

gsap.from(".hero", {
    opacity: 0,
    diartion: 1
})

gsap.from("picture:nth-child(1)", {
    y: -50,
    duration: 2
})

gsap.from("picture:nth-child(2)", {
    y: 50,
    duration: 2
})

//ANIMAÇÕES CARDS

gsap.from(".card", {
    opacity: 0,
    filter: "blur(10px)",
    stagger: .3,
    scrollTrigger: {
        trigger: ".card",
        markers: false,
        start: "0% 90%",
        end: "100% 70%",
        scrub: true
    }

})

gsap.from(".secaoObrigado ul li", {
    opacity: 0,
    x: 40,
    filter: "blur(10px)",
    stagger: .1,
    scrollTrigger: {
        trigger: ".secaoObrigado ul",
        markers: false,
        start: "50% 90%",
        end: "100% 70%",
        scrub: true
    }
})

//ANIMAÇÂO DEPOIMENTOS

gsap.from(".secaoDepoimentos",{
    opacity: 0,
    filter: "blur(10px)",
    stagger: .3,
    scrollTrigger: {
        trigger: ".secaoDepoimentos",
        markers: false,
        start: "0% 90%",
        end: "100% 70%",
        scrub: true
    }

})


//ANIMAÇÕES FOOTER

gsap.from("footer", {
    y: -200,
    immediateRender: false,
    scrollTrigger: {
        trigger: "footer",
        markers: false,
        start: "0% 90%",
        end: "70% 70%",
        scrub: true,
        invalidateOnRefresh: true
    }
})

//ANIMAÇÃO TEXTO SPLITTEXT

const grupoTextoSplit = document.querySelectorAll(".textoSplit");

grupoTextoSplit.forEach((textoUnicoSplit) => {
    const split = SplitText.create(textoUnicoSplit, {
        type: "lines,words,chars",
        mask: "lines"
    });

    gsap.from(split.chars, {
        y: 40,
        opacity: 0,
        duration: .3,
        stagger: .03,
        scrollTrigger:{
            trigger: textoUnicoSplit,
            markers: false
        }

    });
});

//PRELOADER
}


const tl = gsap.timeline({
    onComplete(){
        animarPagina()
        gsap.to("#preloader",{
            opacity:0,
            duration: .7,
            onComplete(){
                gsap.to("#preloader",{
                    display:"none"
                })
            }
        })
    }
});

tl.to("#preloader svg",{
    opacity:1,
    duration: 1,
    ease:"power2.out" 
});

tl.to("#preloader path",{
    duration:3,
    strokeDashoffset:0,
    ease: "none"
},"<");

tl.to("#preloader path",{
    duration: 1,
    fill: "rgb(168,19,19)",
    strokeDashoffset:0
},"-=2");



