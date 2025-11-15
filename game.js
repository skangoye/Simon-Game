var body = $("body");
var h1 = $("h1");
var greenBtn = $(".green");
var redBtn = $(".red");
var blueBtn = $(".blue");
var yellowBtn = $(".yellow");
var startBtn = $(".start");
var soundFolder = "./sounds/";
var buttons = [redBtn, greenBtn, blueBtn, yellowBtn];
var btnSounds = ["red.mp3", "green.mp3", "blue.mp3", "yellow.mp3"];

/*game control variables*/
var gameStatus = {started:false, over:true, level:1};
var level = {value:1};

/*user and game sequences*/
gameSeq = [];
userSeq = [];

body.on("keypress", function(){
  if(gameStatus.started === false){
    setTimeout(()=>{
      startNewSequence(gameSeq, gameStatus, buttons, h1);
    }, 1000);
    gameStatus.started = true;
    gameStatus.over = false;
  }
});

startBtn.click(function(){
  if(gameStatus.started === false){
    gameStatus.started = true;
    gameStatus.over = false;
    startBtn.addClass("hide");
    setTimeout(()=>{
      startNewSequence(gameSeq, gameStatus, buttons, h1);
    }, 1000);
  }
});

function handleGameStart(){

}

redBtn.click(function(event){
  console.log(event);
  console.log(redBtn);
  animObject(redBtn, "pressed", 100);
  playSound(soundFolder + "red.mp3");
  if (gameStatus.started === false){
    gameOver(body, h1);
  }
  else {
    //push 0 for red
    userSeq.push(0);
    //check the sequences
    checksequence(gameSeq, userSeq, gameStatus);
  }
});

greenBtn.click(function(){
  animObject(greenBtn, "pressed", 100);
  playSound(soundFolder + "green.mp3");
  if (gameStatus.started === false){
    gameOver(body, h1);
  }
  else {
    //push 1 for green
    userSeq.push(1);
    //check the sequences
    checksequence(gameSeq, userSeq, gameStatus);
  }
});

blueBtn.click(function(){
  animObject(blueBtn, "pressed", 100);
  playSound(soundFolder + "blue.mp3");
  if (gameStatus.started === false){
    gameOver(body, h1);
  }
  else {
    //push 2 for blue
    userSeq.push(2);
    //check the sequences
    checksequence(gameSeq, userSeq, gameStatus);
  }
});

yellowBtn.click(function(){
  animObject(yellowBtn, "pressed", 100);
  playSound(soundFolder + "yellow.mp3");
  if (gameStatus.started === false){
    gameOver(body, h1);
  }
  else {
    //push 3 for yellow
    userSeq.push(3);
    //check the sequences
    checksequence(gameSeq, userSeq, gameStatus);
  }
});

function playSound(soundLink){
  var audio = new Audio(soundLink);
  if (audio !== null){
    audio.play();
  }
}

function animObject(object, animationClass, timeInMs){
  object.addClass(animationClass);
  setTimeout(()=>{
    object.removeClass(animationClass);
  }, timeInMs);
}

function gameOver(animObj, textObj){
  animObject(animObj, "game-over", 100);
  textObj.text("Perdu! Ton score est " + gameStatus.level);
  playSound(soundFolder + "wrong.mp3");
  //reset game control variables
  gameStatus.started = false;
  gameStatus.over = true;
  gameStatus.level = 1;
  //reset the sequence arrays
  gameSeq.length = 0;
  userSeq.length = 0;
  //show the start button
  startBtn.removeClass("hide");
}

function startNewSequence(gameSequence, gameStatus, buttons, textObj){
  //set h1 heading with the new level
  textObj.text("Level " + gameStatus.level);
  var random = Math.floor((Math.random() * buttons.length));
  animObject(buttons[random], "pressed", 100);
  playSound(soundFolder + btnSounds[random]);
  gameSequence.push(random);
}

function checksequence(gameSeq, userSeq, gameStatus){
  userSeqSize = userSeq.length;
  gameSeqSize = gameSeq.length;
  if (isEquals(userSeq, gameSeq, userSeqSize)){
    if (userSeqSize === gameSeqSize){
      //increase game Level
      gameStatus.level ++;
      //start new sequence with some delay
      setTimeout(()=>{
        startNewSequence(gameSeq, gameStatus, buttons, h1);
      }, 1000);
      //remove all the user sequence array elements
      userSeq.length = 0;
    }
    else{
      //do nothing...wait a new user input to check the sequence
    }
  }
  else {
    //wrong user sequence input => game over
    gameOver(body, h1);
  }
}


function isEquals(array1, array2, length){
  if ((array1.length < length) || (array2.length < length)){
    return false;
  }
  for (var i=0; i<length; i++){
    if (array1[i] !== array2[i]){
      return false;
    }
  }
  return true;
}
