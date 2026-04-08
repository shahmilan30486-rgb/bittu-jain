 function calc(op) {
            const n1 = Number(document.getElementById('num1').value);
            const n2 = Number(document.getElementById('num2').value);
            let res = 0;

            switch(op) {
                case '+': res = n1 + n2; break;
                case '-': res = n1 - n2; break;
                case '*': res = n1 * n2; break;
                case '/': res = n2 !== 0 ? n1 / n2 : "Error"; break;
                case 'sqrt': res = Math.sqrt(n1); break;
                case 'sq': res = Math.pow(n1, 2); break;
                case 'cube': res = Math.pow(n1, 3); break;
                case 'p4': res = Math.pow(n1, 4); break;
                case 'mod': res = n1 % n2; break;
            }
            
            document.getElementById('result').innerText = "Result: " + res;
          
        }

