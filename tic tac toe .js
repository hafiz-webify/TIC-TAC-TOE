let turn = 1;
let head = document.getElementById("head");
let one = document.getElementById("first");
let two = document.getElementById("sec");
let three = document.getElementById("third");
let four = document.getElementById("fourth");
let five = document.getElementById("fifth");
let six = document.getElementById("sixth");
let seven = document.getElementById("seventh");
let eight = document.getElementById("eighth");
let nine = document.getElementById("ninth");
let winner = false;

function handleClick(changeno) { 
  let num = document.getElementById(changeno);
  if (num.innerText !== "") return;
  if (turn === 1) {
    num.innerText = "❌";
    head.innerText = "Turn of ⭕";
    turn = 2;
  } else {
    num.innerText = "⭕";
    head.innerText = "Turn of ❌";
    turn = 1;
  }
  if (
    (one.innerText !== "" &&
      one.innerText === "❌" &&
      one.innerText == two.innerText &&
      two.innerText == three.innerText) ||
    (four.innerText !== "" &&
      four.innerText === "❌" &&
      four.innerText == five.innerText &&
      five.innerText == six.innerText) ||
    (seven.innerText !== "" &&
      seven.innerText == "❌" &&
      seven.innerText == eight.innerText &&
      eight.innerText == nine.innerText) ||
    (one.innerText !== "" &&
      one.innerText === "❌" &&
      one.innerText == four.innerText &&
      four.innerText == seven.innerText) ||
    (two.innerText !== "" &&
      two.innerText === "❌" &&
      two.innerText === five.innerText &&
      five.innerText === eight.innerText) ||
    (three.innerText !== "" &&
      three.innerText == "❌" &&
      three.innerText == six.innerText &&
      six.innerText == nine.innerText) ||
    (one.innerText !== "" &&
      one.innerText == "❌" &&
      one.innerText == five.innerText &&
      five.innerText == nine.innerText) ||
    (three.innerText !== "" &&
      three.innerText == "❌" &&
      three.innerText == five.innerText &&
      five.innerText == seven.innerText)
  ) {
    alert(" ❌ player is Winner");
    head.innerText = "Player ❌ is winner.";
    location.reload();
    let winner = true;
  } else {
    if (
      (one.innerText !== "" &&
        one.innerText === "⭕" &&
        one.innerText == two.innerText &&
        two.innerText == three.innerText) ||
      (four.innerText !== "" &&
        four.innerText === "⭕" &&
        four.innerText == five.innerText &&
        five.innerText == six.innerText) ||
      (seven.innerText !== "" &&
        seven.innerText == "⭕" &&
        seven.innerText == eight.innerText &&
        eight.innerText == nine.innerText) ||
      (one.innerText !== "" &&
        one.innerText === "⭕" &&
        one.innerText == four.innerText &&
        four.innerText == seven.innerText) ||
      (two.innerText !== "" &&
        two.innerText === "⭕" &&
        two.innerText === five.innerText &&
        five.innerText === eight.innerText) ||
      (three.innerText !== "" &&
        three.innerText == "⭕" &&
        three.innerText == six.innerText &&
        six.innerText == nine.innerText) ||
      (one.innerText !== "" &&
        one.innerText == "⭕" &&
        one.innerText == five.innerText &&
        five.innerText == nine.innerText) ||
      (three.innerText !== "" &&
        three.innerText == "⭕" &&
        three.innerText == five.innerText &&
        five.innerText == seven.innerText)
    ) {
      alert(" ⭕ is Winner");
      head.innerText = "Player ⭕ is Winner.";
      location.reload();
    }
    if (
      one.innerText !== "" &&
      two.innerText !== "" &&
      three.innerText !== "" &&
      four.innerText !== "" &&
      five.innerText !== "" &&
      six.innerText !== "" &&
      seven.innerText !== "" &&
      eight.innerText !== "" &&
      nine.innerText !== "" &&
      winner == false
    ) {
      alert("It's a draw!");
      head.innerText="It's a draw!"
      location.reload();
    }
  }
}
