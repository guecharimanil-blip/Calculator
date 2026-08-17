const numberButtons = document.querySelectorAll(".nums, .controls");
const btnPlus = document.getElementById("+");
const btnMinus = document.getElementById("-");
const btnMultiply = document.getElementById("*");
const btnDivide = document.getElementById("/");
const btnClear = document.getElementById("clr");
const input = document.getElementById("display");
const calcBtn = document.getElementById("=")
let expression;
function calculate(a, operator, b) {
    try{
        a = Number(a)
        b = Number(b)
        let result;
        switch (operator) {
            case "+":
                result = a + b;
                break;
            case "-":
                result = a - b;
                break;
            case "*":
                result = a * b;
                break;
            case "/":
                result = a / b;
                break;
            default:
                result = 0;
                break;
            
        }
        if (!Number.isFinite(result)) {
            input.value = "Error"
            throw new Error("Math error")
        }
        else {
            return result;
        }    
    }
    catch (error){
        input.value = error.message
    }
}
function main() {
    numberButtons.forEach((button) => {
        button.addEventListener("click",
            () => {
                if (input.value === "0") {
                    input.value = ""
                }
                input.value += button.textContent
                
            }
        )
    })
    calcBtn.addEventListener("click", () => {
        expression = input.value.split(/([+\-*/])/)
        if (expression.length >= 3 && expression[0] !== "" && expression[1] !== "" && expression[2] !== "") {
            input.value = calculate(...expression);
        }
    })  
    btnClear.addEventListener("click", 
        () => {
            input.value = "0";
            expression = [];
        }
    )
}
main()




















































































































































































































