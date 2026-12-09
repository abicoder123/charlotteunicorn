    let emoji = document.getElementById("unicorn");

    function moveEmoji() {
        let x = Math.random() * 700;
        let y = Math.random() * 300;

        emoji.style.left = x + "px";
        emoji.style.top = y + "px";
    }

    setInterval(moveEmoji, 266);



   unicorn.onclick = () => {
    message.innerHTML = "YAYAYAYAY YOU WINN!!!!";
    emoji.style.display = "none";
};
