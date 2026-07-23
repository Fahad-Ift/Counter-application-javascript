let count = 0;
function counter(){
    count = count + 1;

    const display = document.getElementById('counterdisplay');
    display.textContent = count;
}

function counterreverse(){
    count = count - 1;

    const display = document.getElementById('counterdisplay');
    display.textContent = count;
}

function reset(){
    count = 0;

    const display = document.getElementById('counterdisplay');
    display.textContent = count;
}
