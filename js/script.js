//////////////////////////////////
// ANIMATED SCROLLING
//////////////////////////////////

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry)=> {
        if(entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    })
}, {})

const quizQuestions = document.querySelectorAll(".question");
quizQuestions.forEach(el => observer.observe(el));

//////////////////////////////////
// WEIGHTED VOTING SYSTEM
//////////////////////////////////

const votes = {
    hair: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    eyebrows: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    eyes: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    nose: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    mouth: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    outfit: [0, 0, 0, 0, 0],
    accessories: [0, 0, 0, 0]
}