// Marion Rouault February 2016
// This function draws a filled square displaying the current task color cue.

function draw_cue(taskcolor)
{		
	// 30 colour pairs. avoid red/green pairs.
	// set of color is slightly changed because feedback square is filled so we want to be able to read Correct in black letters:
	var colorz = ["#1874CD","#FF6600","#FF8C00","#9932CC","#B8860B","#228B22","#FF4500","#7FFFD4","#9ACD32","#6495ED","#A0522D","#DC143C",
	"#556B2F","#00B5B8","#FF1493","#7b00d6","#32CD32","#800080","#FF6347","#1E90FF","#8100e0","#EE82EE","#EE82EE","#FF7F50",
	"#87CEFA","#7CFC00","#F0E68C","#2E8B57","#637d37","#229954",

	"#47D247","#C71585","#3d3df4","#FFD700","#6A5ACD","#9370DB","#00CED1","#FFA07A","#DB7093","#F4A460","#008B8B","#BDB76B",
	"#FFA333","#DAA520","#8FBC8F","#CD5C5C","#778899","#00FA9A","#008080","#BC8F8F","#40E0D0","#349E63","#B22222","#00b500",
	"#FF69B4","#7B68EE","#8B008B","#FFA500","#DA70D6","#F1C40F"] ;

	var feedbackCanvas = document.getElementById("myFeedbackCanvas");
  	var feedbackContext = feedbackCanvas.getContext("2d");

	var feedbackCenterWidth = feedbackCanvas.width / 2.0;
	var feedbackCenterHeight = feedbackCanvas.height / 2.0;
    var squareWidth = 50; //stimulus size: size of the black boxes
	var sqystartpoint= feedbackCenterHeight - (squareWidth/2) ;
	var sqxstartpoint= feedbackCenterWidth  - (squareWidth/2) ;

	feedbackContext.clearRect(0,0, feedbackCenterWidth, feedbackCanvas.height); // Clear the canvas: clearRect() clears the specified pixels within a given rectangle

	// Create colored cue box
	if (taskcolor === "practice") {feedbackContext.fillStyle = "#D2691E";} // special color CHOCOLATE for practice trials
	else if (taskcolor === "white") {feedbackContext.fillStyle = "#FFFFFF";} // for which task (invisible x in xab)
	else {feedbackContext.fillStyle = colorz[taskcolor-1];}
	feedbackContext.fillRect(sqxstartpoint, sqystartpoint, squareWidth, squareWidth); 

	var string4feedback = feedbackCanvas.toDataURL();
	feedbackContext.clearRect(0, 0, feedbackCanvas.width, feedbackCanvas.height);
	return string4feedback;	
}