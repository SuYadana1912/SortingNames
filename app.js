// UI

const getinput = document.getElementById('search');

let getsortazbtn = document.getElementById('sortaz'),
    getsortzabtn = document.getElementById('sortza');

const getul = document.getElementById('members');
const getlis = getul.getElementsByTagName('li');

// console.log(getlis);
// console.log(getlis[0]);

getinput.addEventListener('keyup',filter);

getsortazbtn.addEventListener('click',sortingaz);
getsortzabtn.addEventListener('click',sortingza);


function filter(){
    const filter = this.value.toLowerCase();
    // console.log(filter);

    for(let x=0; x < getlis.length; x++){
        // console.log(x);  // 0 to 34

        // getlink = getlis[x].getElementsByTagName('a')[0];
        getlink = getlis[x].querySelector('a');
        // console.log(getlink);

        const getatext = getlink.textContent
        // console.log(getatext);
        // console.log(getatext.toLowerCase());

        if(getatext.toLowerCase().indexOf(filter)>-1){
            getlis[x].style.display = "";
        }else{
            getlis[x].style.display = "none";
        }

    }
}

// Sorting A to Z

function sortingaz(){

    console.log('AtoZ');

    let lis = [];

    for(let i = 0; i < getlis.length; i++){
        // console.log(getlis[i]);
        // console.log(getlis[i].innerHTML);
        console.log(getlis[i].textContent);

        lis.push(getlis[i].textContent);
    }

    // console.log(lis);
    // console.log(lis.sort());
    // console.log(lis.reverse());
    // console.log(lis.sort().reverse());

    const azresults = lis.sort();
    // console.log(azresults);

    getul.innerHTML = "";

    azresults.forEach(function(azresult){
        // console.log(azresult);

        const newli = document.createElement('li');
        const newlink = document.createElement('a');
        newlink.href = "javascript:void(0);";

        newlink.appendChild(document.createTextNode(azresult));

        newli.appendChild(newlink);

        // console.log(newli);

        getul.appendChild(newli);
    })
}


// Sorting Z to A

function sortingza(){

    console.log('ZtoA');

    let lis = [];

    for(let i = 0; i < getlis.length; i++){
        // console.log(getlis[i]);
        // console.log(getlis[i].innerHTML);
        console.log(getlis[i].textContent);

        lis.push(getlis[i].textContent);
    }

    const azresults = lis.sort().reverse();
    // console.log(azresults);

    getul.innerHTML = "";

    azresults.forEach(function(azresult){
        // console.log(azresult);

        const newli = document.createElement('li');
        const newlink = document.createElement('a');
        newlink.href = "javascript:void(0);";

        newlink.appendChild(document.createTextNode(azresult));

        newli.appendChild(newlink);

        // console.log(newli);

        getul.appendChild(newli);
    })
}

