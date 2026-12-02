console.log("Welcome to Pooja's Portfolio!");
const typingElement = document.querySelector(".typing");

const words = [
    "Data Analyst",
    "Data Scientist",
    "Python Developer",
    "Machine Learning Enthusiast"
];

let wordIndex = 0;
let charIndex = 0;
let deleting = false;

function typeEffect() {
    const typing = document.getElementById("typing");
    const currentWord = words[wordIndex];

    if (!typing) return;

    typing.textContent = currentWord.substring(0, charIndex);

    if (!deleting && charIndex < currentWord.length) {
        charIndex++;
        setTimeout(typeEffect, 120);
    } 
    else if (deleting && charIndex > 0) {
        charIndex--;
        setTimeout(typeEffect, 60);
    } 
    else {
        deleting = !deleting;

        if (!deleting) {
            wordIndex = (wordIndex + 1) % words.length;
        }

        setTimeout(typeEffect, 800);
    }
}

typeEffect();

.hero {
    min-height: 70vh;
    display: flex;
    align-items: center;
    justify-content: center;
    text-align: center;
    background: linear-gradient(135deg, #dbeafe, #eff6ff);
    padding: 40px 8%;
}

.hero-content {
    max-width: 750px;
    margin: auto;
}

.hero h3 {
    font-size: 20px;
    margin-bottom: 5px;
}

.hero h1 {
    font-size: 45px;
    margin: 5px 0;
}

.hero h2 {
    font-size: 25px;
    margin: 10px 0;
}

.hero p {
    font-size: 16px;
    line-height: 1.6;
    margin: 15px 0;
}

.hero-buttons {
    display: flex;
    justify-content: center;
    flex-wrap: wrap;
    gap: 12px;
    margin-top: 15px;
}

.hero-buttons .btn {
    margin-top: 0;
}

