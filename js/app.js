function calculate() {
            const g1 = document.getElementById('num1').value;
            const g2 = document.getElementById('num2').value;
            const g3 = document.getElementById('num3').value;

            const n1 = parseFloat(g1);
            const n2 = parseFloat(g2);
            const n3 = parseFloat(g3);

            if (isNaN(n1) || isNaN(n2) || isNaN(n3)) {
                document.getElementById('result').innerText = "Por favor, introduzca los tres numeros.";
                return;
            }

            const average = (n1 + n2 + n3) / 3;

            document.getElementById('resultaEj2').innerHTML = 
                `El promedio de ${n1}, ${n2} y ${n3} es <span style="color: white;">${average.toFixed(2)}</span>`;
        }

