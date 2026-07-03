const socket = io();

document.getElementById("joinBtn").onclick = () => {

    const name = document.getElementById("playerName").value.trim();

    if(name==="") return;

    socket.emit("joinTest", name);

    document.getElementById("status").textContent =
        "🟢 Вы подключены";

};