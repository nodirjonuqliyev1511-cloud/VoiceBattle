const socket = io();

let playersCount = 4;

const count = document.getElementById("count");

const setup = document.getElementById("setup");

const waiting = document.getElementById("waiting");

document.getElementById("plus").onclick = () => {

    playersCount++;

    count.textContent = playersCount;

};

document.getElementById("minus").onclick = () => {

    if(playersCount > 2){

        playersCount--;

        count.textContent = playersCount;

    }

};

document.getElementById("createGame").onclick = () => {

    socket.emit("createRoom", playersCount);

};

socket.on("roomCreated",(room)=>{

    setup.style.display="none";

    waiting.style.display="block";

    document.getElementById("roomCode").textContent=room.roomCode;

    document.getElementById("connectedPlayers").textContent=
        `Подключено: 0 / ${room.maxPlayers}`;

});