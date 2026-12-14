const endDate = new Date();
endDate.setHours(endDate.getHours() + 8);
endDate.setMinutes(endDate.getMinutes() + 24);

function updateTimer() {

  const now = new Date().getTime();
  const distance = endDate.getTime() - now;

  const timer = document.getElementById("timer");
  const timertwo = document.getElementById("timertwo");
  const timerthree = document.getElementById("timerthree");
  const timerfour = document.getElementById("timerfour");
  const timerfive = document.getElementById("timerfive");
  const timersix = document.getElementById("timersix");
  const timerseven = document.getElementById("timerseven");
  const timereight = document.getElementById("timereight");
  const timernine = document.getElementById("timernine");
  const timerten = document.getElementById("timerten");
  const timereleven = document.getElementById("timereleven");
  const timertwoelve = document.getElementById("timertwoelve");
  const timertherteen = document.getElementById("timertherteen");
  const timerfourteen = document.getElementById("timerfourteen");
  const timerfiveteen = document.getElementById("timerfiveteen");
  const timersixteen = document.getElementById("timersixteen");

  if (distance <= 0) {
    timer.innerText = "EXPIRED";
    document.querySelector(".buy-btn").disabled = true;
    document.querySelector(".buy-btn").innerText = "OFFER EXPIRED";
    return;
  }

  const hours = Math.floor(
    distance / (1000 * 60 * 60)
  );

  const minutes = Math.floor(
    (distance % (1000 * 60 * 60)) / (1000 * 60)
  );

  const seconds = Math.floor(
    (distance % (1000 * 60)) / 1000
  );

    timer.innerText = String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timertwo.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timertwo.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timerthree.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timerfour.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timerfive.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timersix.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timerseven.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timereight.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timernine.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timerten.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timereleven.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timertwoelve.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timertherteen.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timerfourteen.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timerfiveteen.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
    timersixteen.innerText =
    String(hours).padStart(2, "0") + ":" +
    String(minutes).padStart(2, "0") + ":" +
    String(seconds).padStart(2, "0")
}

updateTimer();
setInterval(updateTimer, 1000);


// Size Selection
let selectedSize = "";

function selectSize(button) {

  document.querySelectorAll(".size-options button")
    .forEach(btn => btn.classList.remove("active"));

  button.classList.add("active");

  selectedSize = button.innerText;
}


// Buy Button
function buyProduct() {

  const message = document.getElementById("message");

  if (!selectedSize) {
    message.style.display = "block";
    message.innerText = "Please select your size first!";
    return;
  }

  message.style.display = "block";
  message.innerText =
    "Your selected size is: " + selectedSize;
}
