$(".dark-btn").click(
    function(){
  $(".container").toggleClass("dark");
  $(".box").toggleClass("dark");
}
);

$(".spin-btn").click(
    function(){
        $(".box").toggleClass("spin");
    }
);

$(".reveal-btn").click(
    function(){
    // $(".chair").removeClass("reveal");
    // $(".chair").css("display", "block");
    $(".chair").show();
    $(".reveal-btn").hide();
    }
);

$(".draggable").draggable({
    containment: ".container",
    scroll:false,
    snap:true,
    grid: [40,40],
    stack:".draggable"
});