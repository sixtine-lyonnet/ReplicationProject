// Marion Rouault March 2016
// draw a black box circled by a colored frame

function draw_blankstimulus_color(canvasID, taskcolor) 
{
	// 30 colour pairs. avoid red/green pairs.
	// set of color is slightly changed because feedback square is filled so we want to be able to read Correct in black letters:
	var colorz = ["#1874CD","#FF6600","#FF8C00","#9932CC","#B8860B","#228B22","#FF4500","#7FFFD4","#9ACD32","#6495ED","#A0522D","#DC143C",
	"#556B2F","#00B5B8","#FF1493","#7b00d6","#32CD32","#800080","#FF6347","#1E90FF","#8100e0","#EE82EE","#EE82EE","#FF7F50",
	"#87CEFA","#7CFC00","#F0E68C","#2E8B57","#637d37","#229954",

	"#47D247","#C71585","#3d3df4","#FFD700","#6A5ACD","#9370DB","#00CED1","#FFA07A","#DB7093","#F4A460","#008B8B","#BDB76B",
	"#FFA333","#DAA520","#8FBC8F","#CD5C5C","#778899","#00FA9A","#008080","#BC8F8F","#40E0D0","#349E63","#B22222","#00b500",
	"#FF69B4","#7B68EE","#8B008B","#FFA500","#DA70D6","#F1C40F"] ;

	var stimCanvas = document.getElementById(canvasID);
  	var stimContext = stimCanvas.getContext("2d");
  	var stimContextFrame = stimCanvas.getContext("2d");

	//create black stimulus box
	var squareWidth = 250;
	var squareWidthFrame = 280;

	var sqystartpoint = (stimCanvas.height - squareWidth)/2;
	var sqxstartpoint = (stimCanvas.width - squareWidth)/2;

	var sqystartpointFrame = (stimCanvas.height - squareWidthFrame)/2;
	var sqxstartpointFrame = (stimCanvas.width - squareWidthFrame)/2;
	
	if (taskcolor === "practice") {stimContextFrame.fillStyle = "#D2691E";} //special color for practice trials
	else {stimContextFrame.fillStyle = colorz[taskcolor-1];} 
	stimContextFrame.fillRect(sqxstartpointFrame, sqystartpointFrame, squareWidthFrame, squareWidthFrame); // Fill colored square frame

	stimContext.fillStyle = "#000000 "; 
	stimContext.fillRect(sqxstartpoint, sqystartpoint, squareWidth, squareWidth); // Fill black square (stimulus background)
			
	var string4stimulus = stimCanvas.toDataURL();
	
	stimContext.clearRect(0, 0, stimCanvas.width, stimCanvas.height);
	stimContextFrame.clearRect(0, 0, stimCanvas.width, stimCanvas.height);

	return string4stimulus;
}	
