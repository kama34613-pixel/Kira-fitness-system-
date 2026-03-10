const table = document.getElementById("memberTable");

let members = JSON.parse(localStorage.getItem("members")) || [];

function displayMembers(){

    table.innerHTML = "";

members.forEach((member, index) => {

    const row = document.createElement("tr");
    const status = getStatus(member.lastpayment);
    
    row.innerHTML = `
    <td>${index + 1}</td>
    <td>${member.name}</td>
    <td>${member.phone}</td>
    <td>${member.joindate}</td>
    <td>${member.program}</td>
    <td>${member.fee}</td>
    <td>${member.lastpayment}</td>
    <td>${getStatus(member.lastpayment)}</td>
    <td><button class="delete-btn" onclick="deleteMember(${index})">Delete</button></td>
    <td><button onclick="markPaid(${index})">Mark Paid</button></td>
    `;

    if(status ==="Expired"){
    row.style.backgroundColor = "#ffb3b3";
    }

    table.appendChild(row);
});

}

function deleteMember(index){

    if(confirm("Delete this member?")){

    members.splice(index,1);

    localStorage.setItem("members", JSON.stringify(members));

    displayMembers();

    }

}


function markPaid(index){

const today = new Date().toISOString().split("T")[0];

members[index].lastpayment = today;

localStorage.setItem("members", JSON.stringify(members));

displayMembers();

}

function updatePayment(membername, newstatus, newfee){
    let members =
    JSON.parse(localStorage.getItem("members")) || [];

    const memberindex = members.findIndex(member=>member.name===membername);

    if(memberindex !== -1){

        members[memberindex].payment = newstatus;
        members[memberindex].lastpayment = new Date().toISOString().split('T')[0];
        members[memberindex].fee = newfee;

        localStorage.setItem("members",JSON.stringify(members));

        displayMembers();
        alert("Payment updated successfully!");
    } else {
        alert("Member not found!");
    }
}

function getStatus(lastpayment){

const today = new Date();
const paymentDate = new Date(lastpayment);

const diffTime = today - paymentDate;
const diffDays = diffTime / (1000 * 60 * 60 * 24);

if(diffDays > 30){
return "Expired";
}else{
return "Active";
}

}

function searchMember(){

const input = document.getElementById("searchBar").value.toLowerCase();

const rows = document.querySelectorAll("#memberTable tr");

rows.forEach((row) => {

const text = row.textContent.toLowerCase();

row.style.display = text.includes(input) ? "": "none";

});

}


displayMembers();

