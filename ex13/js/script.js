"use strict";

const hourTens = document.getElementById("hour-tens");
const hourUnits = document.getElementById("hour-units");
const minuteTens = document.getElementById("minute-tens");
const minuteUnits = document.getElementById("minute-units");
const secondTens = document.getElementById("second-tens");
const secondUnits = document.getElementById("second-units");
const greeting = document.getElementById("greeting");
const digitalClock = document.getElementById("digital-clock");

function setDigit(imageElement, value) {
  if (!Number.isInteger(value) || value < 0 || value > 9) {
    return;
  }

  imageElement.src = `images/${String(value).padStart(2, "0")}.gif`;
  imageElement.alt = String(value);
}

function formatTwoDigits(value) {
  if (!Number.isInteger(value) || value < 0 || value > 59) {
    return null;
  }

  return {
    tens: Math.floor(value / 10),
    units: value % 10
  };
}

function getGreeting(hour) {
  if (hour < 12) {
    return "Chào buổi sáng";
  }
  if (hour < 18) {
    return "Chào buổi chiều";
  }
  return "Chào buổi tối";
}

function updateClock() {
  const now = new Date();
  const hour = now.getHours();
  const minute = now.getMinutes();
  const second = now.getSeconds();
  const hours = formatTwoDigits(hour);
  const minutes = formatTwoDigits(minute);
  const seconds = formatTwoDigits(second);

  if (!hours || !minutes || !seconds) {
    digitalClock.setAttribute(
      "aria-label",
      "Khong the hien thi gio do du lieu khong hop le"
    );
    return;
  }

  setDigit(hourTens, hours.tens);
  setDigit(hourUnits, hours.units);
  setDigit(minuteTens, minutes.tens);
  setDigit(minuteUnits, minutes.units);
  setDigit(secondTens, seconds.tens);
  setDigit(secondUnits, seconds.units);
  greeting.textContent = getGreeting(hour);

  const timeText =
    `${String(hour).padStart(2, "0")}:` +
    `${String(minute).padStart(2, "0")}:` +
    `${String(second).padStart(2, "0")}`;
  digitalClock.setAttribute("aria-label", `Dong ho hien tai ${timeText}`);
}

updateClock();
setInterval(updateClock, 1000);
