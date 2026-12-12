var increaseBtn = document.querySelector("#incrase");
var resetBtn = document.querySelector("#reset");
var decreaseBtn = document.querySelector("#decrease");
var content = document.querySelector("h2");  
var state = Number(content.textContent) || 0;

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


increaseBtn.addEventListener('click', increaseValue);
decreaseBtn.addEventListener('click', decreaseValue);
resetBtn.addEventListener('click', resetValue);