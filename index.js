setInterval(() =>{
    let d = new Date();
    let hTime = d.getHours();
    let mTime = d.getMinutes();
    let sTime = d.getSeconds();
    let hRotation = (30*hTime) + (mTime/2);
    let mRotation = 6*mTime;
    let sRotation = 6*sTime;

    let hour = document.querySelector('#hour');
    let min = document.querySelector('#minute');
    let sec = document.querySelector('#second');

    hour.style.transform = `rotate(${hRotation}deg)`;
    min.style.transform = `rotate(${mRotation}deg)`;
    sec.style.transform = `rotate(${sRotation}deg)`;

} , 1000);