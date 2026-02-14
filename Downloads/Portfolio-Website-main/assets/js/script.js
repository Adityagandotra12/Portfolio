$(document).ready(function () {
  $("#menu").click(function () {
    $(this).toggleClass("fa-times");
    $(".navbar").toggleClass("nav-toggle");
  });

  $(window).on("scroll load", function () {
    $("#menu").removeClass("fa-times");
    $(".navbar").removeClass("nav-toggle");

    if (window.scrollY > 60) {
      document.querySelector("#scroll-top").classList.add("active");
    } else {
      document.querySelector("#scroll-top").classList.remove("active");
    }

    // scroll spy
    $("section").each(function () {
      let height = $(this).height();
      let offset = $(this).offset().top - 200;
      let top = $(window).scrollTop();
      let id = $(this).attr("id");

      if (top > offset && top < offset + height) {
        $(".navbar ul li a").removeClass("active");
        $(".navbar").find(`[href="#${id}"]`).addClass("active");
      }
    });
  });

  // smooth scrolling
  $('a[href*="#"]').on("click", function (e) {
    e.preventDefault();
    $("html, body").animate(
      {
        scrollTop: $($(this).attr("href")).offset().top,
      },
      500,
      "linear",
    );
  });

  // ========== Get in Touch – EmailJS ==========
  const EMAILJS_PUBLIC_KEY = "dTQbw1iSuTVbpYwUK";
  const EMAILJS_SERVICE_ID = "service_vh5a04d";
  const EMAILJS_TEMPLATE_ID = "template_fu8vt5r";

  emailjs.init(EMAILJS_PUBLIC_KEY);

  $("#contact-form").on("submit", function (event) {
    event.preventDefault();
    var $btn = $(this).find("button[type=submit]");
    var btnText = $btn.html();
    $btn
      .prop("disabled", true)
      .html('Sending <i class="fa fa-spinner fa-spin"></i>');

    emailjs
      .sendForm(EMAILJS_SERVICE_ID, EMAILJS_TEMPLATE_ID, "#contact-form")
      .then(
        function (response) {
          document.getElementById("contact-form").reset();
          alert("Message sent! I'll get back to you soon.");
        },
        function (error) {
          console.error("EmailJS error:", error);
          var msg =
            error && error.text
              ? error.text
              : error && error.message
                ? error.message
                : JSON.stringify(error);
          alert(
            "Form failed: " +
              msg +
              "\n\nCheck Service ID and Template ID in script.js match your EmailJS dashboard.",
          );
        },
      )
      .finally(function () {
        $btn.prop("disabled", false).html(btnText);
      });
  });
  // ========== end EmailJS ==========
});

document.addEventListener("visibilitychange", function () {
  if (document.visibilityState === "visible") {
    document.title = "Portfolio | Aditya Gandotra";
    $("#favicon").attr("href", "assets/images/favicon.png");
  } else {
    document.title = "Come Back To Portfolio";
    $("#favicon").attr("href", "assets/images/favhand.png");
  }
});

// <!-- typed js effect starts -->
var typed = new Typed(".typing-text", {
  strings: ["frontend development", "web development", "App development"],
  loop: true,
  typeSpeed: 50,
  backSpeed: 25,
  backDelay: 500,
});
// <!-- typed js effect ends -->

function getBasePath() {
  var path = window.location.pathname || "";
  if (path.indexOf("/Portfolio") === 0) return "/Portfolio";
  return "";
}

async function fetchData(type) {
  type = type || "skills";
  var base = getBasePath();
  var url;
  if (type === "skills") {
    url = base ? base + "/skills.json" : "skills.json";
  } else {
    url = base ? base + "/projects/projects.json" : "./projects/projects.json";
  }
  var response = await fetch(url);
  if (!response.ok) throw new Error("Failed to load " + url);
  return response.json();
}

function showSkills(skills) {
  var skillsContainer = document.getElementById("skillsContainer");
  if (!skillsContainer || !Array.isArray(skills)) return;
  var skillHTML = "";
  skills.forEach(function (skill) {
    skillHTML += `
        <div class="bar">
              <div class="info">
                <img src=${skill.icon} alt="skill" />
                <span>${skill.name}</span>
              </div>
            </div>`;
  });
  skillsContainer.innerHTML = skillHTML;
}

function showProjects(projects) {
  var projectsContainer = document.querySelector("#work .box-container");
  if (!projectsContainer) return;
  var base = getBasePath();
  var imgBase = base ? base + "/assets/images/projects/" : "./assets/images/projects/";
  var projectHTML = "";
  (projects || []).slice(0, 10).forEach(function (project) {
    var imgFile = project.image && project.image.indexOf(".") > -1 ? project.image : (project.image || "project") + ".png";
    projectHTML +=
      '<div class="box tilt">' +
      '<img draggable="false" src="' + imgBase + imgFile + '" alt="' + (project.name || "project") + '" />' +
      '<div class="content">' +
      '<div class="tag"><h3>' + (project.name || "Project") + "</h3></div>" +
      '<div class="desc">' +
      "<p>" + (project.desc || "") + "</p>" +
      '<div class="btns">' +
      '<a href="' + (project.links && project.links.view || "#") + '" class="btn" target="_blank"><i class="fas fa-eye"></i> View</a>' +
      '<a href="' + (project.links && project.links.code || "#") + '" class="btn" target="_blank">Code <i class="fas fa-code"></i></a>' +
      "</div></div></div></div>";
  });
  projectsContainer.innerHTML = projectHTML;

  // <!-- tilt js effect starts -->
  VanillaTilt.init(document.querySelectorAll(".tilt"), {
    max: 15,
  });
  // <!-- tilt js effect ends -->

  /* ===== SCROLL REVEAL ANIMATION ===== */
  const srtop = ScrollReveal({
    origin: "top",
    distance: "80px",
    duration: 1000,
    reset: true,
  });

  /* SCROLL PROJECTS */
  srtop.reveal(".work .box", { interval: 200 });
}

fetchData().then(function (data) {
  showSkills(data || []);
}).catch(function (err) {
  console.warn("Could not load skills:", err);
});

fetchData("projects").then(function (data) {
  showProjects(data || []);
}).catch(function (err) {
  console.warn("Could not load projects:", err);
});

// <!-- tilt js effect starts -->
VanillaTilt.init(document.querySelectorAll(".tilt"), {
  max: 15,
});
// <!-- tilt js effect ends -->

// pre loader start
// function loader() {
//     document.querySelector('.loader-container').classList.add('fade-out');
// }
// function fadeOut() {
//     setInterval(loader, 500);
// }
// window.onload = fadeOut;
// pre loader end

// disable developer mode
document.onkeydown = function (e) {
  if (e.keyCode == 123) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "I".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "C".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.shiftKey && e.keyCode == "J".charCodeAt(0)) {
    return false;
  }
  if (e.ctrlKey && e.keyCode == "U".charCodeAt(0)) {
    return false;
  }
};

// Start of Tawk.to Live Chat (widget on left side)
var Tawk_API = Tawk_API || {},
  Tawk_LoadStart = new Date();
Tawk_API.customStyle = {
  visibility: {
    desktop: { position: "bl", xOffset: 20, yOffset: 20 },
    mobile: { position: "bl", xOffset: 10, yOffset: 10 },
  },
};
(function () {
  var s1 = document.createElement("script"),
    s0 = document.getElementsByTagName("script")[0];
  s1.async = true;
  s1.src = "https://embed.tawk.to/698efe0842a12c1c364c6b1d/1jhb90kgl";
  s1.charset = "UTF-8";
  s1.setAttribute("crossorigin", "*");
  s0.parentNode.insertBefore(s1, s0);
})();
// End of Tawk.to Live Chat

/* ===== SCROLL REVEAL ANIMATION ===== */
const srtop = ScrollReveal({
  origin: "top",
  distance: "80px",
  duration: 1000,
  reset: true,
});

/* SCROLL HOME */
srtop.reveal(".home .content h3", { delay: 200 });
srtop.reveal(".home .content p", { delay: 200 });
srtop.reveal(".home .content .btn", { delay: 200 });

srtop.reveal(".home .image", { delay: 400 });
srtop.reveal(".home .linkedin", { interval: 600 });
srtop.reveal(".home .github", { interval: 800 });
srtop.reveal(".home .twitter", { interval: 1000 });
srtop.reveal(".home .telegram", { interval: 600 });
srtop.reveal(".home .instagram", { interval: 600 });
srtop.reveal(".home .dev", { interval: 600 });

/* SCROLL ABOUT */
srtop.reveal(".about .content h3", { delay: 200 });
srtop.reveal(".about .content .tag", { delay: 200 });
srtop.reveal(".about .content p", { delay: 200 });
srtop.reveal(".about .content .box-container", { delay: 200 });
srtop.reveal(".about .content .resumebtn", { delay: 200 });

/* SCROLL SKILLS */
srtop.reveal(".skills .container", { interval: 200 });
srtop.reveal(".skills .container .bar", { delay: 400 });

/* SCROLL EDUCATION */
srtop.reveal(".education .box", { interval: 200 });

/* SCROLL PROJECTS */
srtop.reveal(".work .box", { interval: 200 });

/* SCROLL EXPERIENCE */
srtop.reveal(".experience .timeline", { delay: 400 });
srtop.reveal(".experience .timeline .container", { interval: 400 });

/* SCROLL CONTACT */
srtop.reveal(".contact .container", { delay: 400 });
srtop.reveal(".contact .container .form-group", { delay: 400 });
