
document.addEventListener("DOMContentLoaded", function () {

    const enterButton = document.getElementById("enterButton");

    if (enterButton) {
        enterButton.addEventListener("click", function () {

            document.body.classList.add("site-entered");

            window.scrollTo({
                top: 0,
                behavior: "instant"
            });

        });
    }

});
