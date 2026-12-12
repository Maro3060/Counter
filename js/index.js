var increaseBtn = document.querySelector("#incrase");
var resetBtn = document.querySelector("#reset");
var decreaseBtn = document.querySelector("#decrease");
var content = document.querySelector("h2");  
var state = Number(content.textContent) || 0;
var themeBtn = document.querySelector(".theme")

function changeColor() {
    content.classList.remove("text-success", "text-danger", "text-warning");

    if(state > 0) {
        content.classList.add("text-success");
    } else if(state < 0) {
        content.classList.add("text-danger");
    } else {
        content.classList.add("text-warning");
    }
};

changeColor();

function decreaseValue() {
    state--;
    content.textContent = state;
    changeColor();
}

function increaseValue() {
    state++;
    content.textContent = state;
    changeColor();
}

function resetValue() {
    state = 0
    content.textContent = state;
    changeColor();
}

function darkMode() {
    document.body.classList.toggle("bg-black");
    document.body.classList.toggle("bg-white");

    if (document.body.classList == "bg-white") {
        themeBtn.classList.remove("btn-warning")
        themeBtn.classList.add("btn-primary");
        themeBtn.innerHTML = `
            <i class="fa-solid fa-moon"></i>
        `
    } else {
        themeBtn.classList.remove("btn-primary");
        themeBtn.classList.add("btn-warning")
        themeBtn.innerHTML = `
            <i class="fa-solid fa-sun"></i>
        `
    }
}


increaseBtn.addEventListener('click', increaseValue);
decreaseBtn.addEventListener('click', decreaseValue);
resetBtn.addEventListener('click', resetValue);
themeBtn.addEventListener('click', darkMode);