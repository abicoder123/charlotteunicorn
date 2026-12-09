    let unicorn = document.getElementById("unicorn");

    function moveEmoji() {
        let x = Math.random() * 700;
        let y = Math.random() * 300;

        unicorn.style.left = x + "px";
        unicorn.style.top = y + "px";
    }

    setInterval(moveEmoji, 266);



   unicorn.onclick = () => {
    message.innerHTML = "YAYAYAYAY YOU WINN!!!!";
    unicorn.style.display = "none";
};
