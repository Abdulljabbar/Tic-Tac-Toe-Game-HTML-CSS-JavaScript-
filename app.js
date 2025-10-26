let boxes = document.querySelectorAll(".box");
let resetbtn = document.querySelector("#reset-btn");

let msgContainer = document.querySelector(".msg-container");
let newbtn = document.querySelector("#new-game");
let msg = document.querySelector("#msg");

let trunO = true; //playerX, playerY

const winpatterns = [
    [0, 1, 2],
    [0, 3, 6],
    [0, 4, 8],
    [1, 4, 7],
    [2, 5, 8],
    [2, 4, 6],
    [3, 4, 5],
    [6, 7, 8]
];

const resetGame = () =>{
    trunO = true;
    enableBoxes();
    msgContainer.classList.add("hide");
}

boxes.forEach((box) =>{
    box.addEventListener("click", () =>{
        console.log("The box was clicked!...");
        if(trunO){
            box.innerText = "O";
            trunO = false;

        }else{
            box.innerText = "X";
            trunO = true;
        }
        box.disabled = true;
        ckeckWinner();
    });
});

const disableBoxes = () =>{
    for(let box of boxes){
        box.disabled = true;

    }
}
const enableBoxes = () =>{
    for(let box of boxes){
        box.disabled = false;
        box.innerText = "";

    }
}

const showWinner = (Winner) =>{
    msg.innerText = `Congratulations, Winner is ${Winner}`;
    msgContainer.classList.remove("hide");
    disableBoxes();

}

const ckeckWinner = () =>{
    for(let pattren of winpatterns){
        let pos1Val = boxes[pattren[0]].innerText;
        let pos2Val = boxes[pattren[1]].innerText; 
        let pos3Val = boxes[pattren[2]].innerText;

        if (pos1Val !="" && pos2Val !="" && pos3Val !=""){
            if(pos1Val === pos2Val && pos1Val === pos3Val){
                console.log("Winner..", pos1Val);

                showWinner(pos1Val);
            }
        }
    }
};

newbtn.addEventListener("click", resetGame);
resetbtn.addEventListener("click", resetGame);
