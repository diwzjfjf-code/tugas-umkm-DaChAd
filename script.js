function geserMenu(arah) {
    const container = document.getElementById("menuContainer");

    const jarak = container.clientWidth / 3 + 20;

    container.scrollBy({
        left: arah * jarak,
        behavior: "smooth"
    });
}


function geser(arah) {
    const slider = document.getElementById("slider");

    slider.scrollBy({
        left: arah * 330,
        behavior: "smooth"
    });
}
