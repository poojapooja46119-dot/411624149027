let messages = [];

let input = document.getElementById("msg");
let display = document.getElementById("display");
let status = document.getElementById("status");
let count = document.getElementById("count");


input.addEventListener("input", function () {

    count.textContent = "Character Count: " + input.value.length;

});

document.getElementById("add").onclick = function () {

    let text = input.value;

    let promise = new Promise(function (resolve, reject) {

        if (text.length >= 3) {
            resolve(text);
        } else {
            reject("Message must contain at least 3 characters");
        }

    });

    promise.then(function (msg) {

        status.textContent = "Message Added Successfully";

        messages.push(msg);

        showMessages();

        input.value = "";
        count.textContent = "Character Count: 0";

    }).catch(function (error) {

        status.textContent = error;

    });

};


function showMessages() {

    display.innerHTML = "";

    messages.forEach(function (msg) {

        let p = document.createElement("p");

        p.className = "message";

        p.textContent = msg;

        display.appendChild(p);

        setTimeout(function () {

            messages = messages.filter(function (m) {
                return m != msg;
            });

            showMessages();

            status.textContent = "Message Expired";

        }, 10000);

    });

}


document.getElementById("clear").onclick = function () {

    messages = [];

    display.innerHTML = "";

    status.textContent = "All Messages Cleared";

};