function getDate(){
    const date = new Date();
    return date.toLocaleDateString();
}

function getTime(){
    const time = new Date();
    return time.toLocaleTimeString();
}

function addDetails(){
    const detail = document.getElementById('details');
    detail.innerHTML = "";
    const d = document.createElement('h1');
    // d.innerHTML = "";
    const t = document.createElement('h1');
    // t.innerHTML = "";

    d.textContent = `Date : ${getDate()}`;
    t.textContent = `Current Time : ${getTime()}`;

    detail.appendChild(d);
    detail.appendChild(t);

}