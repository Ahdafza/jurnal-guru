function toggleMenu(){

let menu=document.getElementById("menu");

menu.classList.toggle("show");

}


/* SIMPAN DATA KE LOCAL STORAGE */

document.addEventListener("DOMContentLoaded", function(){

let form=document.getElementById("jurnalForm");

if(form){

form.addEventListener("submit", function(e){

e.preventDefault();

let jurnal={

nama:document.getElementById("nama").value,
tanggal:document.getElementById("tanggal").value,
waktu:document.getElementById("waktu").value,
tahun:document.getElementById("tahun").value,
kegiatan:document.getElementById("kegiatan").value

};

let data=JSON.parse(localStorage.getItem("jurnal")) || [];

data.push(jurnal);

localStorage.setItem("jurnal",JSON.stringify(data));

alert("Jurnal berhasil disimpan");

window.location="data.html";

});

}


/* TAMPILKAN DATA */

let table=document.getElementById("jurnalTable");

if(table){

let data=JSON.parse(localStorage.getItem("jurnal")) || [];

data.forEach((j,i)=>{

let row=table.insertRow();

row.innerHTML=

"<td>"+(i+1)+"</td>"+
"<td>"+j.nama+"</td>"+
"<td>"+j.tanggal+"</td>"+
"<td>"+j.waktu+"</td>"+
"<td>"+j.tahun+"</td>"+
"<td>"+j.kegiatan+"</td>";

});

}

});