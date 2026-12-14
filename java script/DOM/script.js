const newElement=document.createElement("h2");
newElement.textContent="i am in pce";
newElement.id="second";
const element=document.getElementById("first");
element.after(newElement);


const newElement2=document.createElement("h3");
newElement2.textContent="i am in cse.";
newElement2.id="third";
newElement2.className="branch";
const element2=document.getElementById("second");
element2.after(newElement2);