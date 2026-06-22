let boxForm = document.querySelector("#box-form");
let boxContainer = document.querySelector("#box-container");

// form inputs
let boxesNumber = document.querySelector("#boxes-number");
let boxWidth = document.querySelector("#box-width");
let boxHeight = document.querySelector("#box-height");
let boxRadius = document.querySelector("#box-radius");
let boxColor = document.querySelector("#box-color");
let boxText = document.querySelector("#box-text");
let textColor = document.querySelector("#text-color");
let boxGap = document.querySelector("#box-gap");

// creating box info object
let boxData = {};

// color validators
let boxColorValidator = document.querySelector("#box-color-error");
let textColorValidator = document.querySelector("#text-color-error");

boxForm.addEventListener('submit', (e) => {
    e.preventDefault();
    boxContainer.innerHTML = "";

    boxColorValidator.style.display = "none";
    textColorValidator.style.display = "none";
    
    const colorRegex = /^#?([a-fA-F0-9]{6}|[a-fA-F0-9]{3})$/;

    boxData.boxesNumber = boxesNumber.value;
    boxData.boxWidth = boxWidth.value;
    boxData.boxHeight = boxHeight.value;
    boxData.boxText = boxText.value;
    boxData.boxRadius = boxRadius.value;

    let textColorValid = textColor.value.match(colorRegex);
    let boxColorValid = boxColor.value.match(colorRegex);

    // box color validation
    if(boxColorValid) {
        boxData.boxColor = boxColor.value;
    } else {
        boxColorValidator.style.display = "initial";
    }
    
    // text color validation
    if(textColorValid) {
        boxData.textColor = textColor.value;
    } else {
        textColorValidator.style.display = "initial";
    }

    boxData.boxGap = boxGap.value;


    if(!textColorValid || !boxColorValid) return;


    // creating boxes
    for(let i=0; i<boxData.boxesNumber; i++) {
        // creating box
        let box = document.createElement("div");
        console.log(boxRadius)
        box.classList.add("box");

        box.innerText = boxData.boxText;
        box.style.width = `${boxData.boxWidth}px`;
        box.style.height = `${boxData.boxHeight}px`;
        box.style.backgroundColor = boxData.boxColor;
        box.style.borderRadius = `${boxData.boxRadius}px`
        box.style.color = boxData.textColor;
        boxContainer.style.gap = `${boxData.boxGap}px`;

        boxContainer.appendChild(box);

    }

})