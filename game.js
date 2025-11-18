// we create an empty array to store the game pattern
const gamePattern = [];
// we create an empty array to store the user clicked pattern
const userClickedPattern = [];
// we create an array with the button colours
let buttonColours = ["red", "blue", "green", "yellow"];
let level = 0;          // Level starts at 0
let started = false;    // Track if game has started

// Reusable flash plugin (NEEDS OPTIMIZATION)
$.fn.flash = function(times, duration) {
    let T = this;
    times = times || 3;      // default number of flashes
    duration = duration || 200; // default duration per fade

    for (let i = 0; i < times; i++) {
        (function(i) {
            setTimeout(function() {
                T.fadeOut(duration, function() {
                    T.fadeIn(duration);
                });
            }, i * duration * 2 + 50);
        })(i);
    }
};

// Function to play sound 
let playSound = function(name) { // here the parameter 'name' is the colour in nextSequence function
    let audio = new Audio("sounds/" + name + ".mp3");
    audio.play();
}


// CODE

function nextSequence() {
   
    level++; // Increase level
    $("h1#level-title").text("Level " + level); // Update h1

    //we generate a random number between 0 and 3
    let randomNumber = Math.floor(Math.random() * 4);
    // from the random number we select a random colour from the buttonColours array
    let randomChosenColour = buttonColours[randomNumber];
    // we add the new random colour to the gamePattern array
    gamePattern.push(randomChosenColour);
   // flash the button 2 times, 100ms each
    $("#" + randomChosenColour).fadeIn(100).fadeOut(100).fadeIn(100); // that the same as = flash() effect, its only fully written out here for clarity 
    playSound(randomChosenColour)
    // we return the random colour to use it outside the function 
    return randomChosenColour;
}



// Detecting which button is clicked 
$(".btn").on("click", function() {
    const UserChosenColour = $(this).attr("id"); // get clicked id
    userClickedPattern.push(UserChosenColour);   // push first
    $(this).flash(1, 100);                       // flash button
    playSound(UserChosenColour);                 // play sound
    animatePress(UserChosenColour);              // animate press
    const currentLevel = userClickedPattern.length - 1;
    checkAnswer(currentLevel);                   // check answer
});


 function animatePress(currentColor) {
    $("#" + currentColor).addClass("pressed");
    setTimeout(function() {
        $("#" + currentColor).removeClass("pressed");
    }, 100);    
}

// detect if a key is pressed to start the game logic is also in top of nextSequence function and top of the file
 $(document).on("keydown", function() {
    if (!started) {
        started = true;
        nextSequence();
    }
});

// check the user's answer against the game pattern
function checkAnswer(currentLevel) {
    if (gamePattern[currentLevel] === userClickedPattern[currentLevel]) {
        console.log("success"); 
        if (userClickedPattern.length === gamePattern.length) {
            setTimeout(function() {
                userClickedPattern.length = 0; // reset the userClickedPattern array for the next level
                nextSequence();
            }, 1000);
        }
    } else {
        playSound("wrong");
        $("body").addClass("game-over");    
        setTimeout(function() {
            $("body").removeClass("game-over");
        }, 100);
        $("h1#level-title").text("Game Over, Press Any Key to Restart");
        startOver();
    }   
}

function startOver() {
    level = 0;
    gamePattern.length = 0;
    started = false;
    userClickedPattern.length = 0;
}   

// Additional feature: 
// Song plays after level 5 
