const $ = (time) => document.querySelector(time);

let timerID = null;
let isRunning = true;

function startClock() {
    
    const updateClock = () => {
        const date = new Date();
        $('#Horas').textContent = date.getHours().toString().padStart(2, '0');
        $('#Minutos').textContent = date.getMinutes().toString().padStart(2, '0');
        $('#Segundos').textContent = date.getSeconds().toString().padStart(2, '0');
    };

    timerID = setInterval(updateClock, 1000);
}

function stopClock() {
    clearInterval(timerID);
}

startClock();

$('#stop').addEventListener('click', () => {
    if (isRunning) {
        stopClock();
        $('#stop').textContent = 'Iniciar Relógio';
        isRunning = false;
    } else {
        startClock();
        $('#stop').textContent = 'Parar Relógio';
        isRunning = true;
    }
  
});
