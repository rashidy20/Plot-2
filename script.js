const next = document.getElementById("next");
const prev = document.getElementById("prev");

next.onclick = function(){

    const items = document.querySelectorAll(".item");

    document.querySelector(".slide").appendChild(items[0]);

}

prev.onclick = function(){

    const items = document.querySelectorAll(".item");

    document.querySelector(".slide").prepend(items[items.length-1]);

}
