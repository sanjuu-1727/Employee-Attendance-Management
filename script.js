document.getElementById("form").onsubmit = function(e){
e.preventDefault();
let id = document.getElementById("id").value;
let name = document.getElementById("name").value;
let working = Number(document.getElementById("working").value);
let present = Number(document.getElementById("present").value);
let leave = Number(document.getElementById("leave").value);
if(id=="" || name==""){
    alert("Fill all fields");
    return;
}
if(present>working){
    alert("Present Days should not exceed Working Days");
    return;
}
if(leave>working){
    alert("Leave Days should not exceed Working Days");
    return;
}
let per = (present/working)*100;
let status;
if(per>=90)
    status="Excellent";
else if(per>=75)
    status="Good";
else if(per>=50)
    status="Average";
else
    status="Poor";
document.getElementById("result").innerHTML +=
"<tr><td>"+id+"</td><td>"+name+"</td><td>"+per.toFixed(0)+"%</td><td>"+status+"</td></tr>";
document.getElementById("form").reset();
}