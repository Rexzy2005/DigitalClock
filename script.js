let hrs = document.getElementById("hrs");
let mins = document.getElementById("mins");
let sec = document.getElementById("sec");
let session = document.getElementById("session");

const getTime = () => {
  let currentTime = new Date();

  hrs.innerHTML =
    ((currentTime.getHours() < 10 ? "0" : "") + currentTime.getHours()) % 12;
  mins.innerHTML =
    (currentTime.getMinutes() < 10 ? "0" : "") + currentTime.getMinutes();
  sec.innerHTML =
    (currentTime.getSeconds() < 10 ? "0" : "") + currentTime.getSeconds();
  hrs.innerHTML = hrs.innerHTML === "0" ? "12" : hrs.innerHTML;

  session.innerHTML = currentTime.getHours() >= 12 ? "PM" : "AM";
};
getTime();

setInterval(() => {
  getTime();
}, 1000);
