//js
//ex1
function showDate(){
    document.getElementById('sd').innerHTML=Date();
}

//ex-2

function showDate2(){
    document.getElementById('sdate').innerHTML=Date();
}

//ex-3

function showTxt(){
    document.getElementById('stext').innerText="Hello World";
}
//ex-4

function bulbOn(){
    document.getElementById('bulb').src="img/on.gif";
}
function bulbOff(){
    document.getElementById('bulb').src="img/off.gif";
}

//ex-5

function changeStyle(){
    document.getElementById('style').style.fontSize="50px";
}

//ex-6

function showText(){
    document.getElementById('s-h').style.display="block";
}
function hideText(){
    document.getElementById('s-h').style.display="none";
}

//ex-7

function dWrite(){
    
    document.write(5 + 2);
}
//ex8

function walert(){
    window.alert(5+5);
}
function cLog(){
    console.log(5+5);
}

//ex9

function wPrint(){
    window.print();
}
