const form = document.getElementById("memberForm");

const lastpayment = document.getElementById("lastpayment").value;

let members = JSON.parse(localStorage.getItem("members")) || [];


form.addEventListener("submit", function(e){

    e.preventDefault();

    const name = document.getElementById("name").value;
    const phone = document.getElementById("phone").value;
    const joindate = document.getElementById("joindate").value;
    const fee = document.getElementById("fee").value;

    let programs = [];

    document.querySelectorAll(".program:checked").forEach((p)=>{
        programs.push(p.value);
    });

    const payment = 
        document.querySelector("input[name='payment']:checked")?.value || "";

    const newMember = {
        name,
        phone,
        joindate,
        program: programs.join(", "),
        fee,
        lastpayment
    };
    members.push(newMember);

    localStorage.setItem("members", JSON.stringify(members));

    alert("Member Added!")

    form.reset();

});