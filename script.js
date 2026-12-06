document.addEventListener("DOMContentLoaded", function () {

    const enterButton = document.getElementById("enterButton");

    const welcomeScreen = document.getElementById("welcome");

    if (enterButton && welcomeScreen) {

        enterButton.addEventListener("click", function () {

            document.body.classList.add("site-entered");

            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

        });

    }

});
