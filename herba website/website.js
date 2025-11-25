document.addEventListener('DOMContentLoaded', function () {
    var modifyButtons = document.querySelectorAll('.update');

    modifyButtons.forEach(function (button) {
        button.addEventListener('click', function () {
            window.location.href = "http://127.0.0.1:5500/modify.html"
        });
    });
});
document.querySelector('.dropDown').addEventListener('mouseover', function () {
    document.getElementById("my-drop-down").style.display = 'block';
});
document.querySelector('.dropDown').addEventListener('mouseleave', function () {
    document.getElementById("my-drop-down").style.display = 'none';
});
