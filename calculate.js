let display = document.getElementById("display");
function pressVal(val){
    console.log(val)
if(display.textContent === '0'){
    display.textContent=val
}else{
            display.textContent += val;

}
};
function clearBtn(){
     display.textContent = "0"

};
function calculate(){
    try{
            display.textContent=eval(display.textContent)
            
        }catch{
        display.textContent="Error";

    };
};