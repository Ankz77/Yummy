const nRings = 36;
const nDots = 18;
const torusR = 8;
const ringR = 5;

const ringA = 360 / nRings;
const dotA = 360 / nDots;

const rotY = document.querySelector(".rotY");

for (let i = 0; i < nRings; i++) {

    const ring = document.createElement("div");
    ring.className = "ring";
    ring.style.transform = `
        rotateY(${i * ringA}deg)
        translateZ(${torusR}em)
    `;

    const rotX = document.createElement("div");
    rotX.className = "rotX";
    rotX.style.animationDelay = `${-(i * 2 / nRings)}s`;

    for (let j = 0; j < nDots; j++) {

        const dot = document.createElement("div");
        dot.className = "dot";
        dot.style.transform = `
            rotateY(${j * dotA}deg)
            translateZ(${ringR}em)
        `;

        rotX.appendChild(dot);
    }

    ring.appendChild(rotX);
    rotY.appendChild(ring);
}