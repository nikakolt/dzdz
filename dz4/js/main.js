document.addEventListener("DOMContentLoaded" , function(){


      let count = 0;
      const button = document.getElementById('clickButton');
      const display = document.getElementById('clickCount');
      const message = document.getElementById('message');

      button.addEventListener('click', function () {
        count++;
        display.textContent = count;

        if (count >= 15) {
          button.disabled = true;
          message.textContent = "Вы достигли максимального количества кликов!";
        }
      });





      let coun = 10;
      const displa = document.getElementById('timer');
      const resetButton = document.getElementById('resetButton');
      let interval;

      function startTimer() {
        interval = setInterval(function () {
          coun--;
          displa.textContent = coun;

          if (coun <= 0) {
            clearInterval(interval);
            displa.textContent = "Время вышло!";
          }
        }, 1000);
      }

      resetButton.addEventListener('click', function () {
        clearInterval(interval);
        coun = 10;
        displa.textContent = coun;
        startTimer();
      });

      startTimer();





      let cou = 0;
      let interv;
      const displ = document.getElementById('timer');
      const startButton = document.getElementById('startButton');
      const stopButton = document.getElementById('stopButton');
      const resetButt = document.getElementById('resetButt');

      startButton.addEventListener('click', function () {
        if (!interval) {
          interval = setInterval(function () {
            cou++;
            displ.textContent = cou;
          }, 1000);
        }
      });

      stopButton.addEventListener('click', function () {
        clearInterval(interval);
        interval = null;
      });

      resetButt.addEventListener('click', function () {
        clearInterval(interval);
        interval = null;
        cou = 0;
        displ.textContent = cou;
      });








});