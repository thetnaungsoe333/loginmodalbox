// UI
let getmodalbtn = document.getElementById('modal-btn'),
    getmodalbox = document.getElementById('login-modal'),
    getbtnclose = document.querySelector('.btn-close');

// Method 1
// getmodalbtn.addEventListener('click',function(){
//     getmodalbox.style.display = "block";
// });

// getbtnclose.addEventListener('click',function(){
//     getmodalbox.style.display = "none";
// });

// window.onclick = function(e){
//     if(e.target === getmodalbox){
//         getmodalbox.style.display = "none";
//     }
// };


// Method 2
getmodalbtn.addEventListener('click',openmodal);
getbtnclose.addEventListener('click',closemodal);
function openmodal(){
    getmodalbox.style.display = "block";
}

function closemodal(){
    getmodalbox.style.display = "none";
}

window.onclick = function(e){
    if(e.target === getmodalbox){
        closemodal();
    }
};







