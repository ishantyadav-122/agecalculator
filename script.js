let countdownInterval;

/* CALCULATE AGE */

function calculateAge(){

    let dob =
    document.getElementById("dob").value;

    if(dob==""){
        alert("Please select birth date");
        return;
    }

    let birthDate = new Date(dob);

    let today = new Date();

    let years =
    today.getFullYear() -
    birthDate.getFullYear();

    let months =
    years*12 +
    (today.getMonth() -
    birthDate.getMonth());

    let days =
    Math.floor(
    (today-birthDate)/
    (1000*60*60*24)
    );

    let weeks =
    Math.floor(days/7);

    let hours = days*24;

    let minutes = hours*60;

    let seconds = minutes*60;

    /* SHOW AGE */

    document.getElementById("ageText").innerHTML =
    years + " Years Old 🎉";

    document.getElementById("years").innerHTML = years;
    document.getElementById("months").innerHTML = months;
    document.getElementById("weeks").innerHTML = weeks;
    document.getElementById("days").innerHTML = days;
    document.getElementById("hours").innerHTML = hours;
    document.getElementById("minutes").innerHTML = minutes;
    document.getElementById("seconds").innerHTML = seconds;

    document.getElementById("years2").innerHTML = years;
    document.getElementById("months2").innerHTML = months;
    document.getElementById("weeks2").innerHTML = weeks;
    document.getElementById("days2").innerHTML = days;
    document.getElementById("hours2").innerHTML = hours;
    document.getElementById("minutes2").innerHTML = minutes;
    document.getElementById("seconds2").innerHTML = seconds;

    /* BORN DAY */

    let bornDay =
    birthDate.toLocaleString(
    'en-us',
    {weekday:'long'}
    );

    document.getElementById("bornDay").innerHTML =
    bornDay;

    /* NEXT BIRTHDAY */

    clearInterval(countdownInterval);

    function updateCountdown(){

        let now = new Date();

        let nextBirthday =
        new Date(
        now.getFullYear(),
        birthDate.getMonth(),
        birthDate.getDate()
        );

        if(now > nextBirthday){
            nextBirthday.setFullYear(
            now.getFullYear()+1
            );
        }

        let diff =
        nextBirthday - now;

        let d =
        Math.floor(diff/(1000*60*60*24));

        let h =
        Math.floor(diff/(1000*60*60)) % 24;

        let m =
        Math.floor(diff/(1000*60)) % 60;

        let s =
        Math.floor(diff/1000) % 60;

        document.getElementById("countDays").innerHTML = d;
        document.getElementById("countHours").innerHTML = h;
        document.getElementById("countMinutes").innerHTML = m;
        document.getElementById("countSeconds").innerHTML = s;

    }

    updateCountdown();

    countdownInterval =
    setInterval(updateCountdown,1000);

    document.getElementById("result")
    .classList.add("active");

}