//////////////////////////////////
// ANIMATED SCROLLING
//////////////////////////////////
const bgc = document.getElementById("quiz-bg");
const canvas = document.getElementById("created-character");
// Background color changing idea using a foreach loop that would update using the intersection observers/ quiz question data.
const bgColors = {
    0: "rgb(25,25,50)",
    1: "rgba(41, 47, 104, 1)",
    2: "rgba(33, 63, 129, 1)",
    3: "rgba(45, 134, 207, 1)",
    4: "rgba(106, 205, 245, 1)",
    5: "rgba(125, 201, 252, 1)",
    6: "rgba(161, 127, 240, 1)",
    7: "rgba(119, 59, 199, 1)",
    8: "rgba(60, 35, 148, 1)",
    9: "rgb(25,25,50)",
    10: "rgb(25,25,50)",
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
        if (entry.isIntersecting) {
            entry.target.classList.add("show");
        } else {
            entry.target.classList.remove("show");
        }
    })
}, {});

const quizQuestions = document.querySelectorAll(".question");
quizQuestions.forEach(el => observer.observe(el));

//////////////////////////////////
// WEIGHTED VOTING SYSTEM
//////////////////////////////////

let votes = {
    hair: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    eyebrows: [0, 0, 0, 0, 0, 0, 0, 0, 0],
    eyes: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    nose: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    mouth: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
    outfit: [0, 0, 0, 0, 0],
    accessory: [0, 0, 0, 0]
}

document.querySelector('main').addEventListener("change", (answerEl) => {
    if (answerEl.target.type === "radio") {
        // console.log("hello testing");
        voteCalculator();
    }
})

function voteCalculator() {

    votes = {
        hair: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        eyebrows: [0, 0, 0, 0, 0, 0, 0, 0, 0],
        eyes: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        nose: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        mouth: [0, 0, 0, 0, 0, 0, 0, 0, 0, 0],
        outfit: [0, 0, 0, 0, 0],
        accessory: [0, 0, 0, 0]
    };

    const checker = document.querySelectorAll('input[type="radio"]:checked');
    // console.log("hello testing if this works too");

    checker.forEach(optionSelected => {
        weightedAnswer(optionSelected.name, optionSelected.value);
    })
}

function weightedAnswer(question, answer) {
// HAIR | EYES | EYEBROWS ////////////////////////////////////////
    if (question === "q1") {
        if (answer === "option1") {
            votes.hair[4] += 5;
            votes.hair[6] += 3;
            votes.hair[3] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        } else if (answer === "option2") {
            votes.hair[7] += 5;
            votes.hair[8] += 3;
            votes.hair[11] += 1;
            votes.eyebrows[1] += 5;
            votes.eyebrows[4] += 3;
            votes.eyebrows[8] += 1;
            votes.eyes[6] += 5;
            votes.eyes[7] += 3;
            votes.eyes[2] += 1;
        } else if (answer === "option3") {
            votes.hair[5] += 5;
            votes.hair[2] += 3;
            votes.hair[9] += 1;
            votes.eyebrows[7] += 5;
            votes.eyebrows[5] += 3;
            votes.eyebrows[9] += 1;
            votes.eyes[1] += 5;
            votes.eyes[2] += 3;
            votes.eyes[10] += 1;
        } else {
            votes.hair[1] += 5;
            votes.hair[4] += 3;
            votes.hair[10] += 1;
            votes.eyebrows[5] += 5;
            votes.eyebrows[9] += 3;
            votes.eyebrows[7] += 1;
            votes.eyes[8] += 5;
            votes.eyes[9] += 3;
            votes.eyes[11] += 1;
        }
    } else if (question === "q2") {
        if (answer === "option1") {
            votes.hair[1] += 5;
            votes.hair[4] += 3;
            votes.hair[8] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        } else if (answer === "option2") {
            votes.hair[5] += 5;
            votes.hair[5] += 3;
            votes.hair[5] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        } else if (answer === "option3") {
            votes.hair[5] += 5;
            votes.hair[5] += 3;
            votes.hair[5] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        } else {
            votes.hair[5] += 5;
            votes.hair[5] += 3;
            votes.hair[5] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        }
    } else if (question === "q3") {
        if (answer === "option1") {
            votes.hair[5] += 5;
            votes.hair[5] += 3;
            votes.hair[5] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        } else if (answer === "option2") {
            votes.hair[5] += 5;
            votes.hair[5] += 3;
            votes.hair[5] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        } else if (answer === "option3") {
            votes.hair[5] += 5;
            votes.hair[5] += 3;
            votes.hair[5] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        } else {
            votes.hair[5] += 5;
            votes.hair[5] += 3;
            votes.hair[5] += 1;
            votes.eyebrows[2] += 5;
            votes.eyebrows[6] += 3;
            votes.eyebrows[3] += 1;
            votes.eyes[12] += 5;
            votes.eyes[13] += 3;
            votes.eyes[5] += 1;
        }

// NOSE | MOUTH | ACCESSORIES //////////////////////////////////

    } else if (question === "q4") {
        if (answer === "option1") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option2") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option3") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        }
    } else if (question === "q5") {
        if (answer === "option1") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option2") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option3") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        }
    } else if (question === "q6") {
        if (answer === "option1") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option2") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option3") {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else {
            votes.nose[5] += 5;
            votes.nose[5] += 3;
            votes.nose[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        }

// OUTFIT | FINAL CHANGES ////////////////////////////////

    } else if (question === "q7") {
        if (answer === "option1") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option2") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option3") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        }
    } else if (question === "q8") {
        if (answer === "option1") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option2") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option3") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        }
    } else if (question === "q9") {
        if (answer === "option1") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option2") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option3") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        }
    } else if (question === "q10") {
        if (answer === "option1") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option2") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else if (answer === "option3") {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        } else {
            votes.outfit[5] += 5;
            votes.outfit[5] += 3;
            votes.outfit[5] += 1;
            votes.mouth[2] += 5;
            votes.mouth[6] += 3;
            votes.mouth[3] += 1;
            votes.accessory[12] += 5;
            votes.accessory[13] += 3;
            votes.accessory[5] += 1;
        }
    }

    drawCharacter();
}

function getMaxIndex(arr) {
    if (arr.length === 0) return -1;
    let maxValue = arr[0];
    let maxIndex = 0;

    for (let i = 1; i < arr.length; i++) {
        if (arr[i] > maxValue) {
            maxValue = arr[i];
            maxIndex = i;
        }
    }

    return maxIndex;
}

function drawCharacter() {
    const context = canvas.getContext("2d");
    const drawOrder = ["eyes", "nose", "mouth", "eyebrows", "hair", "accessory", "outfit"];
    const filepaths = ["assets/base.png"];

    context.clearRect(0, 0, canvas.width, canvas.height);

    drawOrder.forEach((part) => {
        const winningChoice = getMaxIndex(votes[part]) + 1;
        // console.log(winningChoice);
        // console.log(filepaths);
        filepaths.push("assets/" + part + winningChoice + ".png");
    });
    drawImages(context, filepaths, 0);
}

function drawImages(context, filepaths, index) {

    if (index >= filepaths.length) {
        return;
    };

    const filepath = filepaths[index];
    const img = new Image();

    img.onload = () => {
        context.drawImage(img, 0, 0, canvas.width, canvas.height);
        drawImages(context, filepaths, index + 1);
    };
    img.src = filepath;
}