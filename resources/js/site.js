/// clock & timer
    function updateClock() {
      const now = new Date();
      const days = ["Sun", "Mon", "Tue", "Wed", "Thu", "Fri", "Sat"];
      const day = days[now.getDay()];
      const date = now.toLocaleDateString('en-GB', { day: '2-digit', month: '2-digit' });
      const time = now.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });
      document.getElementById("clock").textContent = `${day} ${date} ${time}`;
    }

    updateClock(); // initial call
    setInterval(updateClock, 1000); // update every second
  
