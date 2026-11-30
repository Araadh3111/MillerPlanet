//notes left to do
const songs = [
    {file: "song1.mp3", title: "Cornfield Chase"},
    {file: "song2.mp3", title: "Can you hear the music?"},
    {file: "song 3.mp3", title: "Shooting Stars"},
    {file: "song 4.mp3", title: "Cigarettes out the Window"},
    {file: "song 5.mp3", title: "Back in Black"},
]
let currentSong = 0;
const prevSong = document.getElementById("prev-btn");
const nextSong = document.getElementById("next-btn");
const songTitle = document.getElementById("song-title");
const playButton = document.getElementById("play"); // future notes for me documenet(get element by id) gets the element that we named inhtml by its id and main purpose to store in the variable
const song = document.getElementById("player"); //same just getting the audio atribute set in html
const pauseButton = document.getElementById("pause");
pauseButton.style.display = "none"; // to hide the pause button in beginning we use buttonname.style.display

//this function will decide what will happen to the specific button once its clicked (addeventlistener)
playButton.addEventListener("click",function(){
    song.play();
    playButton.style.display = "none"; // now that the song has played we hide the play button
    pauseButton.style.display = "inline-block"; //to show pause button hidden earlier
});

//thsi one wil pause the song addeventlistener
pauseButton.addEventListener("click", function(){
    song.pause();
    pauseButton.style.display = "none";//again hidingthe pause buton to show the play one
    playButton.style.display ="inline-block"; //to remember use style.display with variable plus none to hide and inline block nto show

});
prevSong.addEventListener("click", function(){
    currentSong -= 1;
    if (currentSong < 0){
        currentSong = songs.length -1;
    }
    playsong(currentSong)
});

function playsong(index){
    song.src = songs[index].file;
    songTitle.textContent = songs[index].title;
    song.play();
    playButton.style.display = "none"; // now that the song has played we hide the play button
    pauseButton.style.display = "inline-block"; //to show pause button hidden earlier

}
function nextTrack(){
    currentSong += 1;
    if (currentSong > songs.length-1){
        currentSong = 0;
    }
    playsong(currentSong)
}
nextSong.addEventListener("click", nextTrack)
song.addEventListener("ended", nextTrack)