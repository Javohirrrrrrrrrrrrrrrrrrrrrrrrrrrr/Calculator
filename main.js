function add(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = num1 + num2;
    document.getElementById('res').value = result;
}

function sub(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = num1 - num2;
    document.getElementById('res').value = result;
}

function mul(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = num1 * num2;
    document.getElementById('res').value = result;
}

function div(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = num2 !== 0 ? num1 / num2 : "Error";
    document.getElementById('res').value = result;
}

function power(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = Math.pow(num1, num2);
    document.getElementById('res').value = result;
}

function percent(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = (num1 * num2) / 100;
    document.getElementById('res').value = result + "%";
}

function sqrt(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = Math.pow(num1, 1 / num2);
    document.getElementById('res').value = result;
}

function maxi(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = Math.max(num1, num2);
    document.getElementById('res').value = result;
}

function mini(){
    let num1 = Number(document.getElementById('num1').value);
    let num2 = Number(document.getElementById('num2').value);
    let result = Math.min(num1, num2);
    document.getElementById('res').value = result;
}

function clr(){
    document.getElementById('num1').value = "";
    document.getElementById('num2').value = "";
    document.getElementById('res').value = "";
}