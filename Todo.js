let input = document.querySelector("input");
let btn = document.querySelector("button");
let ul = document.querySelector("ul");

btn.addEventListener("click", function(){
    let li = document.createElement("li");
    li.innerText = input.value;
    input.value = "";

    let delBtn = document.createElement("button");
    delBtn.innerText = "Delete";
    delBtn.classList.add("del");
    li.appendChild(delBtn);
    ul.append(li);
});

ul.addEventListener("click", function(event){
    let item = event.target.parentElement;
    if(event.target.nodeName == "BUTTON"){
        item.remove();
    }
});
