function updateClock(){
    const now=new Date();


    const date=now.toLocaleDateString('en-GB',{
        day:'2-digit',
        month:'long',
        year:'numeric'

    });
    const time=now.toLocaleTimeString();
    document.getElementById('date').innerHTML=date;
    document.getElementById('clock').innerHTML=time;
    console.log(date,time);
}

updateClock();

setInterval(updateClock,1000);
