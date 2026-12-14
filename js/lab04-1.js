$(function () {
  $("#changeBtn").on("click", function () {
   
    $("#heading").text("My Lab04 jQuery DOM Example");

    $("#colorList li").each(function () {
      const color = $(this).data("color");
      $(this).css("color", color);
    });

    $('#animalList li[data-animal="dog"]').html(
      '<img class="animal-img" src="Dog.jpg" alt="Dog" />'
    );
    $('#animalList li[data-animal="cat"]').html(
      '<img class="animal-img" src="Cat.jpg" alt="Cat" />'
    );

    if ($('#animalList li[data-animal="mouse"]').length === 0) {
      $("#animalList").append(
        '<li data-animal="mouse"><img class="animal-img" src="mouse.jpg" alt="Mouse" /></li>'
      );
    }
  });
});