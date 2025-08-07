const buttons = document.querySelectorAll("button");
const display = document.querySelector(".calculator-display");

let input = '';

buttons.forEach(button => {
    button.addEventListener("click", ()=>{
        const value = button.textContent;

        if(value === 'AC'){
            input = '';
            display.value = '';
        }else if(value === '='){
            try{
                input = eval(input).toString();
                display.value = input;
                console.log(input);
            }catch{
                display.value = "ERROR";
                input = '';
            }
        }else{
            input += value;
            display.value = input;
        }
    });
});