const socket = io();

socket.on("welcome", (message) => {

    alert(message);

    console.log(message);

});