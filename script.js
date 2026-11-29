
// 1. Light and Dark Mode

$("#themeToggle").click(function () {

    $("body").toggleClass("light-mode");

    if ($("body").hasClass("light-mode")) {
        $(this).text("☾");
    } else {
        $(this).text("☀");
    }

});


// 2. Filter Projects by Specialization

$(".filter-btn").click(function () {

    let filter = $(this).attr("data-filter");

    $(".filter-btn").removeClass("active");
    $(this).addClass("active");

    $(".project-item").each(function () {

        let categories = $(this).attr("data-category").split(" ");

        if (filter === "all" || categories.includes(filter)) {
            $(this).stop(true, true).fadeIn(250);
        } else {
            $(this).stop(true, true).fadeOut(200);
        }

    });

});


// 3. Show Project Details in Bootstrap Modal

$("#projectModal").on("show.bs.modal", function (event) {

    let button = $(event.relatedTarget);

    $("#modalTitle").text(button.attr("data-title"));
    $("#modalDescription").text(button.attr("data-description"));
    $("#modalTech").text(button.attr("data-tech"));

});


// 4. Contact Form Validation

function validateField(field) {

    let value = field.val().trim();
    let error = "";

    if (value === "") {

        error = "This field is required.";

    } else if (field.attr("id") === "email") {

        let emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!emailPattern.test(value)) {
            error = "Please enter a valid email address.";
        }

    }

    field.toggleClass("is-invalid", error !== "");

    field.next(".error-message").text(error);

    return error === "";

}


// 5. Real-Time Validation

$("#contactForm input, #contactForm textarea").on("input", function () {

    validateField($(this));

    $("#formSuccess").text("");

});


// 6. Form Submission

$("#contactForm").submit(function (event) {

    event.preventDefault();

    let isValid = true;

    $("#contactForm input, #contactForm textarea").each(function () {

        if (!validateField($(this))) {
            isValid = false;
        }

    });

    if (isValid) {

        $("#formSuccess").text(
            "Your form is valid! Thank you for contacting me."
        );

        this.reset();

        $("#contactForm .form-control").removeClass("is-invalid");

        $(".error-message").text("");

    }

});


// 7. Open Photography Images

$(".photo-item").click(function () {

    $("#lightboxImage").attr("src", $(this).attr("data-photo"));

    $("#photoLightbox")
        .addClass("open")
        .attr("aria-hidden", "false");

});


// 8. Close Photography Images

function closeLightbox() {

    $("#photoLightbox")
        .removeClass("open")
        .attr("aria-hidden", "true");

    $("#lightboxImage").attr("src", "");

}

$("#closeLightbox").click(closeLightbox);


$("#photoLightbox").click(function (event) {

    if (event.target === this) {
        closeLightbox();
    }

});


// Close image using Escape key

$(document).on("keydown", function (event) {

    if (event.key === "Escape") {
        closeLightbox();
    }

});

$(".hero-tag").click(function () {

    let filter = $(this).attr("data-filter");

    if (filter) {

        $(".filter-btn[data-filter='" + filter + "']").click();

        document.getElementById("projects").scrollIntoView({
            behavior: "smooth"
        });

    } else {

        document.getElementById("photography").scrollIntoView({
            behavior: "smooth"
        });

    }

});
