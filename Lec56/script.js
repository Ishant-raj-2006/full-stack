// prompt("Hello")
let option = prompt("Selce option \n 1. Basic Arithmatic(+ , - , * , / ) \n 2. Currency conversion ($ to INR or INR to $)\n 3. Weight conversion (Kg to Grams) \n 4. Temperature conversion: (Celsius to Fahrenheit) \n Intro choice 1, 2, 3, 4  ")
switch(option){
    case '1' :
        let num1 = parseFloat(prompt("Enter the first number = "))
        let num2 = parseFloat(prompt("Enter the 2nd number = "))
        let op = prompt("Enter Your Operations (+ , - , * , / )")
        let result;
        if(op == '+') result = num1 + num2;
        else if(op == '-') result = num1 - num2;
        else if(op == '*') result = num1 * num2;
        else if(op == '/') result = num1 / num2;
        alert("Result = "+ result);
        break;

        case '2' :
            let CurrencyChoice = prompt("Enter 1 to convert dollar to INR, or  2 to convert INR to dollar. ")
            let exchange = 91;
            let amount = parseFloat (prompt("Enter the amount = "))
            if(CurrencyChoice == '1'){
                let result = amount*exchange;
               
                alert("Result "+result +"INR");
            }
            else if(CurrencyChoice == '2'){
            let result = amount/exchange;
            }
            else{
                alert("Invalide Currency Choice ")
            }
            break;
            case '3' :
                let kg = parseFloat(prompt("Enter weight in KG = "));
                alert("Result = "+kg*1000+" Gram");
                break;
                case '4':
                    let temp = parseFloat(prompt("Enter temperature in Celsius. = "));
                    let res = (temp * 9/5) + 32
                    alert("result = "+res +" F");
                    break;
                default : alert ("Invalide Choice");
                }