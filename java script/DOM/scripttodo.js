let input=document.querySelector("#taskinput");
let addbtn=document.querySelector("#addBtn");
let tasklist=document.querySelector("#tasklist");
addbtn.addEventListener("click",()=>{
    let task=input.Value.trim();
    if(task=="") return;
    let li=document.createElement("li");
    let span=document.createElement("span");
    span.textContent=task;
    let deletebtn=document.createElement("button");
    deletebtn.textContent("Button");
    deletebtn.classList.add("delete");
    deletebtn.addEventListener("click", () => {
        li.remove();
    });
    li.appendChild(span);
    li.appendChild(deleteBtn);
    tasklist.appendChild(li);
    input.value=" ";

});