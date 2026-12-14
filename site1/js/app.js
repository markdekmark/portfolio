$(document).ready(function(){
$("#headerlogo").click(function(){
console.log('click success');
    
function getAlanWakeColor() {
  const darkHex = '01234567';
  let color = '#';
  for (let i = 0; i < 6; i++) {
    color += darkHex[Math.floor(Math.random() * darkHex.length)];
  }
  return color;
}
$("#wrap").css("background", getAlanWakeColor())
$("#synopsis").fadeToggle(1000);
    } );

    $("#curtain").animate({"top":"-99vh"}, 2000, function(){
    alert("Greetings from Alan Wake!")
});
$("#headerlogo").animate({"left":"0px"}, 2000);
$("#article").animate({"right":"0px"}, 2000)
});
$("#headerlogo").animate({})

