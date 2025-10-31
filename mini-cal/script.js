const monthNameEl = document.getElementById("month-name");

const dayNameEl = document.getElementById("day-name");

const dayNumerEl = document.getElementById("day-num");

const yearEl = document.getElementById("year");

const date = new Date();

const month = date.getMonth();


monthNameEl.innerText = date.toLocaleDateString("en",{month:"long"});


dayNameEl.innerText = date.toLocaleDateString("en", {weekday:"long"});

dayNumerEl.innerHTML = date.getDate();

yearEl.innerText = date.getFullYear();


function updateSeconds() {
      let date = new Date();
      seconds.innerText = date.getSeconds();  // yahi line use ho rahi hai
    }

updateSeconds();
setInterval(updateSeconds, 1000); 





