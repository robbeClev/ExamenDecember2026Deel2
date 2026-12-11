$("#donker").click(function () {
 $("body").removeClass("w3-white").addClass("w3-black");
});
$("#licht").click(function () {
 $("body").removeClass("w3-black").addClass("w3-white");
});     


$(".w3-card").mouseenter(function () {
 $(this).addClass("w3-yellow");
 $(this).addClass("w3-border");
 $(this).addClass("w3-border-yellow");
});
$(".w3-card").mouseleave(function () {
 $(this).removeClass("w3-yellow");
 $(this).removeClass("w3-border");
 $(this).removeClass("w3-border-yellow");
});

$(".filmtitel").dblclick(function () {
 $(this).css("text-color", "red");
 $(this).css("color", "yellow");
}); 

$("#reserveer1").mousedown(function () {
 $(this).removeClass("w3-blue").addClass("w3-red");
 $( "#geres1" ).removeClass("w3-hide");
}); 
$("#reserveer2").mousedown(function () {
 $(this).removeClass("w3-blue").addClass("w3-red");
 $( "#geres2" ).removeClass("w3-hide");
}); 
$("#reserveer3").mousedown(function () {
 $(this).removeClass("w3-blue").addClass("w3-red");
 $( "#geres3" ).removeClass("w3-hide");
}); 