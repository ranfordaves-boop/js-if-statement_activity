const button = document.getElementById("btn1");
const resultParagraph = document.getElementById('result')

button.addEventListener("click", function(){
    console.clear();
    let isUserReady = confirm("Are you ready?");
    console.log(isUserReady);
    
    resultParagraph.textContent = `User Confirmation Status: ${isUserReady}`;
    resultParagraph.style.fontWeight = "bold";
    resultParagraph.style.color = isUserReady ? "green" : "red";
    
    if (isUserReady){
        alert("User ready!");
    }
    else{
        alert("User is NOT ready.")
    }
});