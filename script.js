document.addEventListener("DOMContentLoaded", function () {

    const discoverButton = document.querySelector(".hero-button");
    const aboutSection = document.querySelector("#about");

    if (!discoverButton || !aboutSection) {
        return;
    }

    discoverButton.addEventListener("click", function (event) {

        event.preventDefault();
        
document.body.classList.remove("landing-page");

        setTimeout(function () {
            aboutSection.scrollIntoView({
                behavior: "smooth"
            });
        }, 100);

    });

});﻿
