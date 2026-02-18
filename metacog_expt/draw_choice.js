// Marion Rouault February 2016
// this function draws a thick colored square around your chosen box, left or right, to mark the choice

function draw_choice(responseSide, feedbackStim_DataURL, taskcolor)
{		

	// set of color is slightly changed because feedback square is filled so we want to be able to read "Correct" in black letters:
	var colorz = ["#1874CD","#FF6600","#FF8C00","#9932CC","#B8860B","#228B22","#FF4500","#7FFFD4","#9ACD32","#6495ED","#A0522D","#DC143C",
	"#556B2F","#00B5B8","#FF1493","#7b00d6","#32CD32","#800080","#FF6347","#1E90FF","#8100e0","#EE82EE","#EE82EE","#FF7F50",
	"#87CEFA","#7CFC00","#F0E68C","#2E8B57","#637d37","#229954",

	"#47D247","#C71585","#3d3df4","#FFD700","#6A5ACD","#9370DB","#00CED1","#FFA07A","#DB7093","#F4A460","#008B8B","#BDB76B",
	"#FFA333","#DAA520","#8FBC8F","#CD5C5C","#778899","#00FA9A","#008080","#BC8F8F","#40E0D0","#349E63","#B22222","#00b500",
	"#FF69B4","#7B68EE","#8B008B","#FFA500","#DA70D6","#F1C40F"] ;

	var feedbackCanvas = document.getElementById("myFeedbackCanvas");
  	var feedbackContext = feedbackCanvas.getContext("2d");

	var feedbackCenterWidth = feedbackCanvas.width / 2.0;
	//var feedbackCenterHeight = feedbackCanvas.height / 2.0;
    var squareWidth = 250; //stimulus size
	var sqystartpoint= (feedbackCanvas.height - squareWidth)/2;
	var sqxstartpoint= (feedbackCenterWidth - squareWidth)/2;
		
	feedbackContext.clearRect(0, 0, feedbackCenterWidth, feedbackCanvas.height); // Clear the canvas
	


	if (taskcolor === "pres") {feedbackContext.fillStyle = "#808080";} // special color GREY for presentation trials
	else if (taskcolor === "practice") {feedbackContext.fillStyle = "#D2691E";} // special color CHOCOLATE for practice trials
	else if (taskcolor === "black") {feedbackContext.fillStyle = "#0000FF";}
	else {feedbackContext.fillStyle = colorz[taskcolor-1];}

	
	if (responseSide == "left") // If they responded to left stimulus
	{
		var leftPos = feedbackCanvas.width / 4.0; // Place at left position = 200
	}
	else if (responseSide == "right") // If thqey responded to right stimulus
	{
		var leftPos = feedbackCanvas.width * 3.0 / 4.0; // Place at right position = 600
	}
	else // If they don't respond
	{
		var leftPos = feedbackCanvas.width / 2.0; // Place in center of screen = 400
		feedbackContext.fillStyle = 'red'; // Use red square as feedback
	}

	// Create feedback box
	feedbackContext.fillRect(leftPos - 125 - 23, sqystartpoint - 23, squareWidth + 46, squareWidth + 46); 



	// test added 2019
	feedbackContext.fillStyle = "#000000 "; 
	feedbackContext.fillRect(leftPos - 125, sqystartpoint, squareWidth, squareWidth); // Fill black square (stimulus background)
	//end test added 2019



	// To display the stimulus from the original type 1 judgment
	if (feedbackStim_DataURL !== "") // If there is a dataURL
	{
		var stimImage = new Image; // Create an image
		stimImage.src = feedbackStim_DataURL; // Set the image to the dataURL
		feedbackContext.drawImage(stimImage,leftPos-200, 0); // Draw the image over the colored box already displayed on the screen
	}

	
	var string4feedback = feedbackCanvas.toDataURL();

	feedbackContext.clearRect(0, 0, feedbackCanvas.width, feedbackCanvas.height);
	
	return string4feedback;	
}









	

