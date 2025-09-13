let ms = 0, s = 0, m = 0;
    let timer;

    function updateDisplay() {
      document.getElementById("display").innerText = 
        (m<10?"0"+m:m) + ":" + 
        (s<10?"0"+s:s) + ":" + 
        (ms<10?"0"+ms:ms);
    }

    function start() {
      if (!timer) {
        timer = setInterval(() => {
          ms++;
          if (ms == 100) { ms = 0; s++; }
          if (s == 60) { s = 0; m++; }
          updateDisplay();
        }, 10);
      }
    }

    function stop() {
      clearInterval(timer);
      timer = null;
    }

    function reset() {
      stop();
      ms = 0; s = 0; m = 0;
      updateDisplay();
    }

    updateDisplay();