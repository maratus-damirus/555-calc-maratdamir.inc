// 1. Ra, Rb, C -> frequency
function onButtonClick() {
    let unitRa = +document.querySelector("#sra").value;
    let unitRb = +document.querySelector("#srb").value;
    let unitC = +document.querySelector("#src").value;

    let Ra = parseFloat(document.querySelector("#ra").value) * unitRa;
    let Rb = parseFloat(document.querySelector("#rb").value) * unitRb;
    let C = parseFloat(document.querySelector("#c").value) * unitC;

    let results1 = document.querySelector("#results1");

    if (isNaN(Ra) || isNaN(Rb) || isNaN(C) || Ra <= 0 || Rb <= 0 || C <= 0) {
        results1.textContent = "Enter positive Ra, Rb and C";
        return;
    }

    let f = 1.44 / ((Ra + 2 * Rb) * C);
    let D = (Ra + Rb) / (Ra + 2 * Rb) * 100;
    console.log(`NE555 Output signal frequency: ${f} Hz`);

    results1.textContent = `${f.toFixed(2)} Hz`;
    setDuty(D);
}

// 2. f, D, C -> Ra, Rb
function onButtonClick2() {
    let unitf = +document.querySelector("#srf").value;
    let unitC = +document.querySelector("#src2").value;

    let f = parseFloat(document.querySelector("#f").value) * unitf;
    let D = parseFloat(document.querySelector("#duty").value);
    let C = parseFloat(document.querySelector("#c2").value) * unitC;

    let results2 = document.querySelector("#results2");

    if (isNaN(f) || isNaN(C) || f <= 0 || C <= 0) {
        results2.textContent = "Enter positive f and C";
        return;
    }
    if (isNaN(D) || D <= 50 || D >= 100) {
        results2.textContent = "D must be between 50 and 100 %";
        return;
    }

    let d = D / 100;
    let Ra = (1.44 * (2 * d - 1)) / (f * C);
    let Rb = (1.44 * (1 - d)) / (f * C);

    results2.innerHTML = `Ra = ${Ra.toFixed(1)} Ohm<br>Rb = ${Rb.toFixed(1)} Ohm`;
    setDuty(D);
}

// 3. Ra, Rb -> duty cycle
function onButtonClick3() {
    let unitRa = +document.querySelector("#sra3").value;
    let unitRb = +document.querySelector("#srb3").value;

    let Ra = parseFloat(document.querySelector("#ra3").value) * unitRa;
    let Rb = parseFloat(document.querySelector("#rb3").value) * unitRb;

    let results3 = document.querySelector("#results3");

    if (isNaN(Ra) || isNaN(Rb) || Ra <= 0 || Rb <= 0) {
        results3.textContent = "Enter positive Ra and Rb";
        return;
    }

    let D = (Ra + Rb) / (Ra + 2 * Rb) * 100;

    results3.textContent = `${D.toFixed(2)} %`;
    setDuty(D);
}

// Shows one calculator and hides the other two
function changeBg() {
    let currentValue = document.querySelector("#bgs").value;
    let fDiv = document.querySelector("#freq-div");
    let dDiv = document.querySelector("#d-div");
    let rDiv = document.querySelector("#r-div");

    if (currentValue === "f") {
        dDiv.style.display = 'none';
        rDiv.style.display = 'none';
        fDiv.style.display = 'block';
    }
    else if (currentValue === "d") {
        fDiv.style.display = 'none';
        rDiv.style.display = 'none';
        dDiv.style.display = 'block';
    }
    else if (currentValue === "r") {
        fDiv.style.display = 'none';
        dDiv.style.display = 'none';
        rDiv.style.display = 'block';
    }
}
