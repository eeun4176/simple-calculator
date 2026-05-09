let output = document.querySelector("input");
let button = document.querySelectorAll("button");

for(let i = 0; i < button.length; i++){
    button[i].addEventListener('click', () =>{
        const buttonValue = button[i].textContent;
        if(buttonValue === "="){
            calculate();
        }else if(buttonValue === "AC"){
            clearOutput();
        }else if(buttonValue === "DEL"){
            deleteItem();
        }else{
            appendValue(buttonValue);
        }
    });
}

const clearOutput = () =>{
    output.value = "";
}

const deleteItem = () => {
    if(output.value.length > 0){
        output.value = output.value.slice(0, -1);
        output.innerHTML = output.value;
    } 
}

const calculate = () => {
    output.value = eval(output.value);
}

const appendValue = (buttonValue) => {
    output.value += buttonValue;
}
