$(function () {
    const defaultTitle = "เริ่มต้นใช้งาน jQuery";
    const updatedTitle = "เปลี่ยนหัวข้อด้วย jQuery สำเร็จแล้ว!";
    let isTitleChanged = false;

    const colors = ["#e74c3c", "#2ecc71", "#9b59b6", "#e67e22", "#1abc9c", "#34495e"];
    let colorIndex = 0;

    $("#btn-remove").on("click", function () {
        $("#pink-box").remove();
    });

    $("#btn-hide").on("click", function () {
        $("#my-box").hide(500);
    });

    $("#btn-show").on("click", function () {
        $("#my-box").show(500);
    });

    $("#btn-toggle").on("click", function () {
        $("#my-box").toggle(400);
    });

    $("#btn-text").on("click", function () {
        isTitleChanged = !isTitleChanged;
        $("#main-title").text(isTitleChanged ? updatedTitle : defaultTitle);
    });

    $("#btn-css").on("click", function () {
        const nextColor = colors[colorIndex % colors.length];
        colorIndex++;
        $("#my-box").css("background-color", nextColor);
    });

    $("#btn-class").on("click", function () {
        $("#description").toggleClass("highlight");
    });

    $("#btn-add").on("click", function () {
        const text = $("#item-input").val().trim();
        if (text !== "") {
            const li = $("<li></li>").text(text);
            $("#item-list").append(li);
            $("#item-input").val("").focus();
        }
    });
});