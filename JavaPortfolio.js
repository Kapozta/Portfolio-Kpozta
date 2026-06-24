// JavaScript Document
function openPDF(pdf){

    document.getElementById("pdfViewer").src = pdf;

    document.getElementById("projectModal").style.display = "flex";
}

function closeProject(){

    document.getElementById("projectModal").style.display = "none";

    document.getElementById("pdfViewer").src = "";
	
}