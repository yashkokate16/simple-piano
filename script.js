

let notes = [
     "77.mp3",
     "79.mp3",
     "84.mp3",
     "96.mp3",
]



let keys = document.querySelectorAll(".keys")
let body = document.body

function playNote(i) {
    console.log(i)
    let audio = new Audio(notes[i])
    console.log(audio)
    audio.play()
}

keys.forEach((key, index) =>{
    console.log(key, index)
    key.addEventListener("click", () =>{
        console.log(index)
        playNote(index)
    })
    
})

body.addEventListener("keydown", (e) => {

    if(e.key === "a") playNote(0);
    if(e.key === "s") playNote(1);
    if(e.key === "d") playNote(2);
    if(e.key === "f") playNote(3);

});


