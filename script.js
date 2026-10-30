let x=10;
let y=2;

function calcLunch(items) {
    let lunchCost = 0;
    for (let item of items) {
        let dish = item.split(":"); // ["Tiramisu", "200"]
        lunchCost = lunchCost + parseInt(dish[1]);
    }
    return [lunchCost, lunchCost/items.length];
}

function onButtonClick() {
    let results = document.querySelector("#results");
    let textRa = +document.querySelector("#ra").value;
    let textRb = +document.querySelector("#rb").value;
    let textC = +document.querySelector("#c").value;

    let unitRa = +document.querySelector("#sra").value;
    let unitRb = +document.querySelector("#srb").value;
    let unitC = +document.querySelector("#src").value;

    let Ra = parseInt(textRa);
    let Rb = parseInt(textRb);
    let C = parseInt(textC);

    let f = (1.44 / ((Ra*unitRa+2*Rb*unitRb) * (C*unitC))).toFixed(2);
    console.log(`NE555 Output signal frequency: ${f} Hz`);

    results.textContent = `${f} Hz`;
}

function onButtonClickDuty() {
    let results = document.querySelector("#results-duty");
    let R = +document.querySelector("#results-duty").value;
    let Rb = +document.querySelector("#dra").value;

    let Rb = +document.querySelector("#sdra").value;
    let Rb = +document.querySelector("#sdrb").value;

    let D = 100*((Ra*unitRa + Rb*unitRb) / (Ra*unitRa + 2*Rb*unitRb)).tofixed(1);
    results.textContent = `${d} Hz`;
}

function changeBg() {
    let currentValue = document.querySelector("#bgs").value;
    document.body.style.backgroundColor = currentValue;
    
    let fDiv = document.querySelector("#freq-div");
    let dDiv = document.querySelector("#d-div");
    let rDiv = document.querySelector("#r-div");

    if (currentValue === "f") {
        dDiv.style.display = 'none';
        rdiv.style.display = 'none';
        fDiv.style.display = 'block';
    }
    else if (currentValue === "d") {
        fDiv.style.display = 'none';
        rdiv.style.display = 'none';
        dDiv.style.display = 'block';
    }
    else if (currentValue === "r") {
        fDiv.style.display = 'none';
        dDiv.style.display = 'none';
        rDiv.style.display = 'block';
    }
}

  //  console.log(LunchItems);
    
    //let lunchCost = 0;
    //for (let item of LunchItems) {
   //     let dish = item.split(":"); // ["Tiramisu", "200"]
   //     lunchCost = lunchCost + parseInt(dish[1]);
   // }
   // console.log(`Total cost: ${lunchCost} RUB`);
   // console.log(`Average dish cost: ${lunchCost/LunchItems.length} RUB`);



// function whatever(a, b) {
  //console.log(a*b);
// }


// whatever(2, 3);
// whatever(3.5, 2);

 // if (cleanTextInput == "") {
    //     alert ("Please, enter your lunch items!");
    // }
    // else {
    //     let lunchItems = cleanTextInput.split(",");
    //     let lunchCosts = calcLunch(lunchItems);

    //     console.log(`Total cost: ${lunchCosts[0]} RUB`);
    //     console.log(`Average dish cost: ${lunchCosts[1]} RUB`);

    //     results.textContent = `Total cost: ${lunchCosts[0]} RUB; \nAverage dish cost: ${lunchCosts[1]} RUB`;
    // }