
let patients=JSON.parse(localStorage.getItem("patients")||"[]");

function display(){
 document.getElementById("count").textContent=patients.length;
 document.getElementById("records").innerHTML=patients.map((p,i)=>`
 <tr>
 <td>${p.name}</td><td>${p.age}</td><td>${p.department}</td>
 <td><button onclick="removePatient(${i})">Delete</button></td>
 </tr>`).join("");
}
document.getElementById("form").addEventListener("submit",e=>{
 e.preventDefault();
 patients.push({
  name:document.getElementById("name").value,
  age:document.getElementById("age").value,
  department:document.getElementById("department").value
 });
 localStorage.setItem("patients",JSON.stringify(patients));
 e.target.reset();display();
});
function removePatient(i){
 patients.splice(i,1);
 localStorage.setItem("patients",JSON.stringify(patients));
 display();
}
display();
