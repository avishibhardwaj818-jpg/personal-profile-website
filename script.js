// Welcome message on the home page (changes with the time of day).
function getGreeting() {
  var hour = new Date().getHours();
  if (hour < 12) return "Good morning";
  if (hour < 17) return "Good afternoon";
  return "Good evening";
}

var welcome = document.getElementById("greeting");
if (welcome) {
  welcome.textContent = getGreeting() + "! Welcome to my website.";
}

// Contact form: validates entries locally. This static website has no server
// or email service, so it must not claim that a message was actually sent.
var contactForm = document.getElementById("contactForm");
if (contactForm) {
  var fields = {
    name: document.getElementById("name"),
    email: document.getElementById("email"),
    date: document.getElementById("date"),
    message: document.getElementById("message")
  };
  var errors = {
    name: document.getElementById("nameErr"),
    email: document.getElementById("emailErr"),
    date: document.getElementById("dateErr"),
    message: document.getElementById("msgErr")
  };
  var formMessage = document.getElementById("formMsg");
  var liveGreeting = document.getElementById("liveGreeting");

  function updateVisitorGreeting() {
    var visitorName = fields.name.value.trim();
    liveGreeting.textContent = visitorName
      ? getGreeting() + ", " + visitorName + "! Welcome to my website, I would love to hear from you."
      : "";
  }

  fields.name.addEventListener("input", function () {
    updateVisitorGreeting();
    errors.name.textContent = "";
    fields.name.removeAttribute("aria-invalid");
  });

  fields.email.addEventListener("input", function () {
    errors.email.textContent = "";
    fields.email.removeAttribute("aria-invalid");
  });

  fields.date.addEventListener("change", function () {
    errors.date.textContent = "";
    fields.date.removeAttribute("aria-invalid");
  });

  fields.message.addEventListener("input", function () {
    errors.message.textContent = "";
    fields.message.removeAttribute("aria-invalid");
  });

  contactForm.addEventListener("submit", function (event) {
    event.preventDefault();
    formMessage.textContent = "";
    Object.keys(errors).forEach(function (key) { errors[key].textContent = ""; });

    var isValid = true;
    if (!fields.name.value.trim()) {
      errors.name.textContent = "Please enter your name.";
      fields.name.setAttribute("aria-invalid", "true");
      isValid = false;
    }
    if (!fields.email.value.trim() || !fields.email.validity.valid) {
      errors.email.textContent = "Please enter a valid email address.";
      fields.email.setAttribute("aria-invalid", "true");
      isValid = false;
    }
    if (!fields.date.value) {
      errors.date.textContent = "Please choose an important date.";
      fields.date.setAttribute("aria-invalid", "true");
      isValid = false;
    }
    if (!fields.message.value.trim() || fields.message.value.trim().length < 5) {
      errors.message.textContent = "Please enter a message of at least 5 characters.";
      fields.message.setAttribute("aria-invalid", "true");
      isValid = false;
    }

    if (!isValid) {
      var firstInvalid = contactForm.querySelector('[aria-invalid="true"]');
      if (firstInvalid) firstInvalid.focus();
      formMessage.textContent = "Please correct the highlighted fields and try again.";
      return;
    }

    formMessage.textContent = "Your form is valid. This demo website does not send or store messages; an email service or backend must be connected to enable delivery.";
    formMessage.classList.add("notice");
  });
}
