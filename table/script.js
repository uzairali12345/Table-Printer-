function printTable() {
    let num = document.getElementById("number").value;
    let result = document.getElementById("result");
    result.innerHTML = "";

    if (num === "") {
        result.innerHTML = "<p>Please enter a number!</p>";
        return;
    }

    for (let i = 1; i <= 10; i++) {
        let line = document.createElement("div");
        line.className = "line";
        line.style.animationDelay = `${i * 0.2}s`;
        line.innerText = `${num} × ${i} = ${num * i}`;
        result.appendChild(line);
    }
}
