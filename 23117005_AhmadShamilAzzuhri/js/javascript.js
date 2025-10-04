
/* toggle menu */
document.addEventListener("DOMContentLoaded", function () {
    const hamburger = document.getElementById("hamburger");
    const navLinks = document.getElementById("nav-links");

    if (hamburger && navLinks) {
        hamburger.addEventListener("click", function () {
            navLinks.classList.toggle("show");
        });
    }
});

/* Contacts alert */
function ProcessCheckout(event) {
    event.preventDefault();

    //input fill in
    const name = document.getElementById("name").value.trim();
    const email = document.getElementById("email").value.trim();
    const message = document.getElementById("msg").value.trim();

    if (name === ""  ||  email === ""  ||  message === ""  ) {
        alert ("Please Complete The Contact Form");
        return;
    }

    /* For valid email */
    if (!email.includes("@") || !email.includes(".")) {
        alert ("Enter a valid email");
        return;
    }
    alert("Message Sent Successfully");

    window.location.href = "Thanks.html";

};

/*Back To Top function*/
window.onscroll = function() {
    const btn = document.getElementById("BackToTop")
    if (document.body.scrollTop > 100 || document.documentElement.scrollTop > 100) {
        btn.style.display = "block";
    } else {
        btn.style.display = "none"
    }
};

function scrollToTop() {
    window.scrollTo({
        top: 0,
        behavior: "smooth"
    });
}

/* confetti Thank you*/
window.addEventListener('load', () => {
    confetti({
        particleCount: 150,
        spread: 100,
        origin: { y: 0.6 }
    });
});