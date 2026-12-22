"use strict";

const calendarForm = document.getElementById("calendar-form");
const dayInput = document.getElementById("day-input");
const monthInput = document.getElementById("month-input");
const yearInput = document.getElementById("year-input");
const formError = document.getElementById("form-error");

const yearOutput = document.getElementById("year");
const monthOutput = document.getElementById("month");
const dayOutput = document.getElementById("day");
const weekdayOutput = document.getElementById("weekday");
const greetingOutput = document.getElementById("greeting");

function getGreeting(hour) {
  if (hour < 12) {
    return "Chào buổi sáng!";
  }
  if (hour < 18) {
    return "Chào buổi chiều!";
  }
  return "Chào buổi tối!";
}

function formatWeekday(date) {
  const weekday = new Intl.DateTimeFormat("vi-VN", {
    weekday: "long"
  }).format(date);

  return weekday.charAt(0).toUpperCase() + weekday.slice(1);
}

function getValidDate() {
  const day = Number(dayInput.value);
  const month = Number(monthInput.value);
  const year = Number(yearInput.value);

  if (
    !Number.isInteger(day) ||
    !Number.isInteger(month) ||
    !Number.isInteger(year) ||
    day < 1 ||
    day > 31 ||
    month < 1 ||
    month > 12 ||
    year < 1 ||
    year > 9999
  ) {
    return null;
  }

  const date = new Date(year, month - 1, day);
  if (
    date.getFullYear() !== year ||
    date.getMonth() !== month - 1 ||
    date.getDate() !== day
  ) {
    return null;
  }

  return { day, month, year, date };
}

function renderCalendar() {
  const result = getValidDate();

  if (!result) {
    formError.textContent =
      "Vui lòng nhập ngày, tháng, năm hợp lệ.";
    [dayInput, monthInput, yearInput].forEach((input) => {
      input.setAttribute("aria-invalid", "true");
    });
    return;
  }

  formError.textContent = "";
  [dayInput, monthInput, yearInput].forEach((input) => {
    input.setAttribute("aria-invalid", "false");
  });

  yearOutput.textContent = String(result.year);
  monthOutput.textContent = `Tháng ${result.month}`;
  dayOutput.textContent = String(result.day);
  weekdayOutput.textContent = formatWeekday(result.date);
}

calendarForm.addEventListener("submit", function (event) {
  event.preventDefault();
  renderCalendar();
});

greetingOutput.textContent = getGreeting(new Date().getHours());
