let display=document.getElementById("display1")

 
function pressButton(value){
    display.value+=value;
}
function clearDisplay(){
    display.value='';
}
function calculate(){
    try{
        display.value=eval(display.value);
    }
    catch(error){
    display.value='error';
    }
}
function decimal(){
    display.value='.'
}
function deletelast(){
    display.value=display.value.slice(0,-1);
}