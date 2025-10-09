var counter = 0;

var number = document.getElementById("num").innerHTML;
//var number = document.getElementById("num");

function Increase(){
    document.getElementById("num").innerHTML = counter;
    counter ++;
}

function decrease(){
    document.getElementById("num").innerHTML = counter;
    counter --;
    
}

function reset(){

    counter = 0;
    
   document.getElementById("num").innerHTML = counter;
     
}