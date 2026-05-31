function appendvalue(val){
     document.getElementById("display").value +=val;


}

function cleardisplay(){
    document.getElementById("display").value = "";
}

function calculatef(){
    let result = eval(document.getElementById("display").value);
    document.getElementById("display").value = result;
}

function del_last(){
    let display = document.getElementById("display");
    display.value = display.value.slice(0, -1);
}

document.addEventListener("keydown", function (event){
    let key = event.key;
    if( key >= '0' && key <= '9' ||
        key == '-' ||
        key == '+' ||
        key == '*' ||
        key == '/' ||
        key == '.' ||
        key == 'cos'
    ){
        appendvalue(key);
    }
    if (key == "Enter"){
        calculatef();
    }
    if (key == "Backspace"){
        del_last();
    }
    if(key == "Escape" || key == 'c' || key == 'C'){
        cleardisplay();
    }
} );

  