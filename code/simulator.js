const calculator = document.getElementById("calculator")
const answer = document.getElementById("answer")
const inputTime = document.getElementById("time-stayed")

const murphAgeAnswer = document.getElementById('murphs-age')
calculator.addEventListener("click", function(){
    const TypedNo = Number(inputTime.value);
    if (TypedNo <= 0 || isNaN(TypedNo)){
        answer.textContent="Please enter a valid number."
        murphAgeAnswer.textContent = ""
    }

    else{
        const earthYears = TypedNo * 7
        answer.textContent = TypedNo*7 + " Years"
        const murphsAge = (TypedNo*7)+10 + " Years"  
        murphAgeAnswer.textContent  = `${earthYears} years passed on Earth. Murph is now ${murphsAge}.`
    }

    

})