let h1 = document.querySelector("h1")
let input = document.querySelector("input")
let btn = document.querySelector("button")
let ul = document.querySelector("ul")

btn.addEventListener("click", function () {

    if (input.value===""){
        alert("please fill")
    }  else{
        alert("added task")
    }

    
    let items = document.createElement("li")
    items.innerText = input.value;
    ul.append(items)

    let deletebtn = document.createElement("button")
    deletebtn.innerText = "delete"
    items.append(deletebtn);
    deletebtn.classList.add("btn");

    deletebtn.addEventListener("click", function () {
        items.remove();
    })

    input.value = "";

})