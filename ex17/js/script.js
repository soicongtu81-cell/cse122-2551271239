"use strict";

const registrationForm = document.querySelector("#registration-form");
const successMessage = document.querySelector("#success-message");

const fields = {
  "full-name": {
    input: document.querySelector("#full-name"),
    message: document.querySelector("#full-name-message")
  },
  email: {
    input: document.querySelector("#email"),
    message: document.querySelector("#email-message")
  },
  password: {
    input: document.querySelector("#password"),
    message: document.querySelector("#password-message")
  },
  "confirm-password": {
    input: document.querySelector("#confirm-password"),
    message: document.querySelector("#confirm-password-message")
  }
};

const submittedFields = new Set();

function validateFullName(value) {
  const trimmedValue = value.trim();
  if (trimmedValue === "") {
    return "Họ và tên không được để trống.";
  }
  if (trimmedValue.length < 2) {
    return "Họ và tên phải có ít nhất 2 ký tự.";
  }
  return "";
}

function validateEmail(value) {
  const trimmedValue = value.trim();
  if (trimmedValue === "") {
    return "Email không được để trống.";
  }
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedValue)) {
    return "Email phải có định dạng hợp lệ, ví dụ an.nv@tlu.edu.vn.";
  }
  return "";
}

function validatePassword(value) {
  if (value === "") {
    return "Mật khẩu không được để trống.";
  }
  if (value.length < 6) {
    return "Mật khẩu phải có ít nhất 6 ký tự.";
  }
  return "";
}

function validateConfirmPassword(value) {
  if (value === "") {
    return "Xác nhận mật khẩu không được để trống.";
  }
  if (value !== fields.password.input.value) {
    return "Mật khẩu xác nhận không khớp.";
  }
  return "";
}

function getValidationMessage(fieldName) {
  const value = fields[fieldName].input.value;

  if (fieldName === "full-name") {
    return validateFullName(value);
  }
  if (fieldName === "email") {
    return validateEmail(value);
  }
  if (fieldName === "password") {
    return validatePassword(value);
  }
  return validateConfirmPassword(value);
}

function setFieldState(fieldName, shouldShowResult) {
  const field = fields[fieldName];
  const errorMessage = getValidationMessage(fieldName);

  field.input.classList.remove("loi", "ok");
  field.message.classList.remove("loi", "ok");

  if (!shouldShowResult) {
    field.message.textContent = "";
    field.input.removeAttribute("aria-invalid");
    return errorMessage;
  }

  if (errorMessage) {
    field.input.classList.add("loi");
    field.message.classList.add("loi");
    field.message.textContent = `✗ ${errorMessage}`;
    field.input.setAttribute("aria-invalid", "true");
  } else {
    field.input.classList.add("ok");
    field.message.classList.add("ok");
    field.message.textContent = "✓ Hợp lệ";
    field.input.setAttribute("aria-invalid", "false");
  }

  return errorMessage;
}

Object.entries(fields).forEach(([fieldName, field]) => {
  field.input.addEventListener("input", () => {
    successMessage.textContent = "";
    submittedFields.add(fieldName);
    setFieldState(fieldName, true);

    if (fieldName === "password" && submittedFields.has("confirm-password")) {
      setFieldState("confirm-password", true);
    }
  });
});

registrationForm.addEventListener("submit", (event) => {
  event.preventDefault();
  let isValid = true;

  Object.keys(fields).forEach((fieldName) => {
    submittedFields.add(fieldName);
    const errorMessage = setFieldState(fieldName, true);
    if (errorMessage) {
      isValid = false;
    }
  });

  if (!isValid) {
    successMessage.textContent = "";
    const firstInvalidField = Object.keys(fields).find((fieldName) =>
      fields[fieldName].input.getAttribute("aria-invalid") === "true"
    );
    if (firstInvalidField) {
      fields[firstInvalidField].input.focus();
    }
    return;
  }

  successMessage.textContent = "✓ Đăng ký tài khoản thành công!";
});
