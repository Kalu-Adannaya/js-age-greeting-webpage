function showGreeting() {
  const userName = document.getElementById("name").value.trim();
  const ageText = document.getElementById("age").value;   // <- here
  const message = document.getElementById("message");

  if (userName === "" || ageText === "") {
    message.textContent = "Please enter your name and age.";
    return;
  }

  const age = Number(ageText);                            // <- and here
  let greeting = "Hello, " + userName + "!";

  if (age > 18) {
    greeting += "\nYou are above 18.";
  } else {
    greeting += "\nYou are not above 18.";
  }

  let counting = "";
  for (let i = 1; i <= 5; i++) {
    counting += i + " ";
  }
  greeting += "\nCounting: " + counting;

  message.textContent = greeting;
}