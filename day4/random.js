let inputvalue = document.getElementById("userinputvalueid");
console.log(inputvalue);

let status1=document.getElementById("statusid");
console.log(status1);

let randomnumber = Math.ceil(Math.random()*20);
console.log(randomnumber);

function check(){
    if(inputvalue.value==""){
        alert("please enter any value")
    }else {
        {let uservalue=parseInt(inputvalue.value);
        if(uservalue===randomNumber){
            status1.textContent="status: you are the winner";

        }else if(uservalue>randomNumber){
            status1.textContent="status: your number is large";
    }else if(uservalue>randomNumber){
            status1.textContent="status: your number is low";

    }
    }
    }
        
    }
        
        

    

    



    


