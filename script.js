window.onload = function() {
    console.log("Page has loaded!");
    addTabIndexToFigures();
    addZoomFunctionality();
};

function addTabIndexToFigures() {
    const figures = document.querySelectorAll('#gallery figure');
    for (let i = 0; i < figures.length; i++) {
        figures[i].setAttribute('tabindex', 0);
        figures[i].addEventListener('focus', onFocusHandler);
        figures[i].addEventListener('blur', onBlurHandler);
        figures[i].addEventListener('mouseover', onMouseOverHandler);
        figures[i].addEventListener('mouseleave', onMouseLeaveHandler);
    }
}

function onFocusHandler(event) {
    event.target.style.outline = "3px solid #007BFF";
}

function onBlurHandler(event) {
    event.target.style.outline = "none";
}

function onMouseOverHandler(event) {
    event.target.style.transform = "scale(1.05)";
}

function onMouseLeaveHandler(event) {
    event.target.style.transform = "scale(1)";
}

function addZoomFunctionality() {
    const figures = document.querySelectorAll('#gallery figure');
    const zoomOverlay = document.getElementById('zoomOverlay');
    const zoomedImage = document.getElementById('zoomedImage');
    const zoomCaption = document.getElementById('zoomCaption');
    const closeZoom = document.getElementById('closeZoom');

    figures.forEach(figure => {
        figure.addEventListener('click', () => {
            const img = figure.querySelector('img');
            const caption = figure.querySelector('figcaption').textContent;
            zoomedImage.src = img.src;
            zoomedImage.alt = img.alt;
            zoomCaption.textContent = caption;
            zoomOverlay.classList.remove('hidden');
        });
    });

    closeZoom.addEventListener('click', () => {
        zoomOverlay.classList.add('hidden');
    });

    zoomOverlay.addEventListener('click', (e) => {
        if (e.target === zoomOverlay) {
            zoomOverlay.classList.add('hidden');
        }
    });
}
