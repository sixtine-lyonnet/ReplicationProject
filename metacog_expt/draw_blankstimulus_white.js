//Marion Rouault March 2016
//Function to draw a blank white stimulus

function draw_blankstimulus_white(canvasID) 
{
	var stimCanvas = document.getElementById(canvasID);
  	var stimContext = stimCanvas.getContext("2d");

	// create white box
	var squareWidth = 250;
	var squareHeight = 125;
	var sqystartpoint= (stimCanvas.height - squareHeight)/2;
	var sqxstartpoint= (stimCanvas.width - squareWidth)/2;
	
	function createbox() {
	stimContext.fillStyle = "#FFFFFF "; 
	stimContext.fillRect(sqxstartpoint,  sqystartpoint, squareWidth, squareHeight);	
	}
	createbox();
	
	var string4stimulus = stimCanvas.toDataURL();
	
	stimContext.clearRect(0, 0, stimCanvas.width, stimCanvas.height);

	return string4stimulus;
}	
