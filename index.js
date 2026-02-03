let display = document.getElementById("display")

function press(input){
    if(display.value == "ERROR"){
        display.value = ""
    }
    else{
        display.value += input
    }
}

function deleteAll(){
    display.value = ""
}

function deleteOne(){
    if(display.value == "ERROR"){
        display.value = ""
    }
    else{
        display.value = display.value.slice(0, -1)
    }
}

function calculate(){
    try{
        display.value = eval(display.value)
    }
    catch(error){
        display.value = "ERROR"
    }
}