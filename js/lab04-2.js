$(function () {
  function runIncrement() {
    const current = parseInt($("#incInput").val(), 10) || 0;
    $("#incInput").val(current + 1);
  }
  $("#btnInc").on("click", runIncrement);
  $("#incInput").on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      runIncrement();
    }
  });

  function calcAdd() {
    const a = parseFloat($("#num1").val()) || 0;
    const b = parseFloat($("#num2").val()) || 0;
    $("#addResult").val(a + b);
  }
  calcAdd();
  $("#btnAdd").on("click", calcAdd);
  $("#num1, #num2").on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      calcAdd();
    }
  });

  function isPrime(n) {
    if (!Number.isInteger(n) || n < 2) return false;
    if (n === 2) return true;
    if (n % 2 === 0) return false;
    for (let i = 3; i * i <= n; i += 2) {
      if (n % i === 0) return false;
    }
    return true;
  }

  function calcPrime() {
    const n = parseInt($("#primeInput").val(), 10);
    if (isPrime(n)) {
      $("#primeResult").val("Prime - จำนวนเฉพาะ");
    } else {
      $("#primeResult").val("Not Prime - ไม่เป็นจำนวนเฉพาะ");
    }
  }
  calcPrime();
  $("#btnPrime").on("click", calcPrime);
  $("#primeInput").on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      calcPrime();
    }
  });


  let secret = Math.floor(Math.random() * 101);
  let count = 0;

  function runGuess() {
    const guess = parseInt($("#guessInput").val(), 10);
    if (isNaN(guess) || guess < 0 || guess > 100) {
      $("#guessStatus").text("กรุณากรอกเลข 0-100");
      return;
    }

    count += 1;
    $("#guessCountText").text("เดาครั้งที่: " + count);

    if (guess === secret) {
      $("#guessStatus").text("ถูกต้อง!!");
    } else if (guess < secret) {
      $("#guessStatus").text("น้อยไป!!");
    } else {
      $("#guessStatus").text("มากไป!!");
    }
  }
  $("#btnGuess").on("click", runGuess);
  $("#guessInput").on("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      runGuess();
    }
  });

  $('input[name="bgColor"]').on("change", function () {
    const color = $(this).val();
    $("body").css("background-color", color);
    if (color === "teal") {
      $("body").css("color", "#ffffff");
    } else {
      $("body").css("color", "#111111");
    }
  });
});