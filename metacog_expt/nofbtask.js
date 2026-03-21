// Marion Rouault January 2017

function nofbtask(practice)
{

var experiment = [] ;

// 30 colour pairs. avoid red/green pairs.
var colorz = ["#1874CD","#4D4D4D","#FF8C00","#9932CC","#B8860B","#228B22","#FF4500","#7FFFD4","#9ACD32","#6495ED","#A0522D","#DC143C",
"#556B2F","#00B5B8","#FF1493","#4B0082","#32CD32","#800080","#FF6347","#1E90FF","#5A009C","#EE82EE","#ADFF2F","#FF7F50",
"#87CEFA","#7CFC00","#F0E68C","#2E8B57","#637d37","#229954",

"#47D247","#C71585","#0000CD","#FFD700","#6A5ACD","#9370DB","#00CED1","#FFA07A","#DB7093","#F4A460","#008B8B","#BDB76B",
"#FFA333","#DAA520","#8FBC8F","#CD5C5C","#778899","#00FA9A","#008080","#BC8F8F","#40E0D0","#349E63","#B22222","#006400",
"#FF69B4","#7B68EE","#8B008B","#FFA500","#DA70D6","#F1C40F"] ;



// Define experimental parameters
var N = 12*24//360 ;              // nb of trials total
var N_series = 12//30 ;        // nb of series (i.e. learning trials + task choice + task ability ratings. This is "blocks" in the paper.)
var N_conditions = 6 ;     // nb of conditions.
var nseries = N/N_series ; // nb of trials per series

// Define keys for responses
var leftkeydots  = 90 ; //Z
var rightkeydots = 77 ; //M
var leftkeytask  = 37 ; // Left arrow key
var rightkeytask = 39 ; // Right arrow key

// Create variables for timing
var pres_fixation_time       = 500 ;
var fixation_time            = 1200;
var prac_choice_display_time = 300 ;
var choice_display_time      = 300 ;
var prac_feedback_trial_time = 1500;
var feedback_trial_time      = 1500;
var pres_stim_time           = 800 ;
var prac_stim_time           = 300 ;
var stim_time                = 300 ;
var inter_trial_interval     = 600 ;



if (N_conditions > 0) // If any trials, run entire task with instructions
{
	
	
		// Basic instructions                                
		var instr1  = ['<p class="instructions">Welcome to the experiment!</p>' +
		'<p class="instructions">Two black boxes with a number of white dots will be presented and you will be asked to judge which box had a higher number of dots.</p>' +
	    '<p class="instructions">If the box on the <strong>left</strong> had more dots, <strong>press Z</strong>.</p>' +
	    '<p class="instructions">If the box on the <strong>right</strong> had more dots, <strong> press M</strong>.</p>' +
  	    '<p class="instructions">You can make your judgement only after the dots have disappeared from the screen.</p>' +
  	    '<p class="instructions">We will start with some practice.</p>' +
		'<p class="instructions">Please respond to the best of your ability.</p>' +
		'<p class="instructions">Press spacebar to start.</p>'];

		// Instructions block
		var instructions1 = 
		{
			type:"text",
			text:instr1,
			data:{label: 'instructions1', trialType: 'instructions1'},
			cont_key: 32
		};

		experiment.push(instructions1);
		

		// Here do a few presentation trials with longer stimuli presentation time (even before practice):
		for (var tr_pres = 0 ; tr_pres < 6 ; tr_pres ++)
			{

				var check_fullscreen = 
				{    
					type: 'fullscreen',    
					showtext: '<p>You need to be in fullscreen mode to continue the experiment! <br></br> Please click the button below to enter fullscreen mode.<br></br><p>',    
					buttontext: "Continue",
					data: {label: 'fullscreen', trialType: 'fullscreen', trialType: 'presentation'}
				};      
				

			 	// draw randomly the nb of dots	 
			 	var stim1dots = Math.round(Math.random() * 80) + 40; // presentation trials are easier: 40 to 81 dots
			   	var stim2dots = 0; 

			 	var stim1 = draw_stimulus("myInnerCanvas", stim1dots); // Create stimulus 1
				var stim2 = draw_stimulus("myInnerCanvas2", stim2dots); // Create stimulus 2 //stim2 is the one with the less dots
			 	
			 	var blankstim1 = draw_blankstimulus("myInnerCanvas");
			 	var blankstim2 = draw_blankstimulus("myInnerCanvas2");

			    var blankstim3 = draw_blankstimulus_white("myInnerCanvas"); // draw a white square in the middle of feedback rectangle


				// Presentation trial
				var pres_trial = 
				{
				type: 'xab',
				stimuli: [['fixation5.png',stim1, stim2]],
				timing_x: pres_fixation_time,
				timing_xab_gap: -1,
				timing_ab: pres_stim_time,
				prompt: '<p style="text-align:center; font-size: 24px">Press Z if the box on the left had more dots. Press M if the box on the right had more dots.</p>',
				timing_response: pres_stim_time,
				data: {trialType: 'presentation', label: 'dottedstim', stim1dots: stim1dots, stim2dots: stim2dots},
				timing_post_trial: 0
				};


				// Presentation trial2 (black boxes while waiting for response)
				var pres_trial_2 = 
				{
				type: 'doublestim',
				stimuli: [[blankstim1, blankstim2]],
				timing_ab: -1,
				prompt: '<p style="text-align:center; font-size: 24px">Press Z if the box on the left had more dots. Press M if the box on the right had more dots.</p>',
				timing_response: -1,
				data: {trialType: 'presentation', label: 'blackboxes'}, //need this for feedback
				timing_post_trial: 0
				};


				// Presentation trial choice display (single-stim)
				var pres_choice = 
				{
					type: 'single-stim',
					stimuli: function() 
					{
						var data = jsPsych.data.getLastTrialData();
						var response = JSON.parse(data.key_press);
						var correct = JSON.parse(data.correct);
						
						// Save which stimulus will be used for feedback
						var feedbackStim = "";
						if (correct)
							feedbackStim = blankstim1; 
						else
							feedbackStim = blankstim2;
						
						var responseSide = "none";
						if(response === leftkeydots) // Pressed Z
							responseSide = "left";
						else if (response === rightkeydots) // Pressed M
							responseSide = "right";
						else // If they didn't respond//never happen for now because infinite time for responding
							feedbackStim = ""; // Display no stimulus during feedback
						
						return draw_choice(responseSide, feedbackStim, "pres");
					},
					timing_stim: prac_choice_display_time,
					timing_response: prac_choice_display_time,
					data: {trialType: 'presentation', label: 'choice'},
					choices: ['none'],
					timing_post_trial: 0     
				}; // end of var pres_choice


				
			    var feedback_pres = draw_feedback_rectangle(blankstim3, "pres");
				
				// Presentation trial feedback
				var pres_feedback = // because choices=['none'] it considers that it is a lost trial and does not expect a response
				{
				type: 'single-stim',
				stimuli: [[feedback_pres]],
				timing_stim: prac_feedback_trial_time,
				timing_response: prac_feedback_trial_time,
				data: {trialType: 'presentation', label: 'feedback'},
				choices: ['none'],
				prompt: function() // Give feedback on correctness of trial in words as well
				{
					var data = jsPsych.data.getLastLastTrialData();
					var correct = JSON.parse(data.correct);	
					if (correct) {
					return '<p style = "color:black; position: relative; left: 325px; top: -325px; font-size: 40px"><strong>Correct</strong></p>';}
					else {return '<p style = "color:black; position: relative; left: 310px; top: -325px; font-size: 40px"><strong>Incorrect</strong></p>';}
				},
				timing_post_trial: inter_trial_interval
				};


				experiment.push(check_fullscreen);
				experiment.push(pres_trial);
				experiment.push(pres_trial_2);
				experiment.push(pres_choice);
				experiment.push(pres_feedback);
				


			} // end of for loop presentation trials




		var instr2 = ['<p class="instructions">Well done!</p>' + 
				'<p class="instructions">In the experiment proper, the dots will be presented more briefly. You should keep looking at the middle of the screen, because there will not be enough time to move your eyes left and right.</p>' + 
				'<p class="instructions"><strong>You will be performing several "judgement of dots" games. Each game is signalled by a different color.</strong></p>' +  
				'<p class="instructions">At the beginning of each trial, you will be presented with a color cue in the middle of the screen, indicating which game you are performing for the current trial. Focus your attention on it.</p>' +
				'<p class="instructions">Press spacebar to continue with an example game (brown game).</p>'];

		var instructions2 = 
		{
			type:"text",
			text:instr2,
			data:{label: 'instructions2', trialType: 'instructions2'},
			cont_key: 32
		};

		experiment.push(instructions2);

		




		// Create experimental design for one individual. 
		// NB: javascript doesnt handle matrices so we use arrays.
		// design is put here in case in the future we need values from a calibration phase.

		// We can shuffle but importantly while keeping the pairs (series_type, nlearningblock):
		var A = [[1,4],[2,4],[3,4],[4,4],[5,4],[6,4],[1,8],[2,8],[3,8],[4,8],[5,8],[6,8],[1,12],[2,12],[3,12],[4,12],[5,12],[6,12],[1,16],[2,16],[3,16],[4,16],[5,16],[6,16],[1,20],[2,20],[3,20],[4,20],[5,20],[6,20]] ;//remplacer par les paires
		// var A = [[1,24],[2,24],[3,24],[4,24],[5,24],[6,24],[1,24],[2,24],[3,24],[4,24],[5,24],[6,24]];

		function shuffler(a) {
    		var j, x, i;
    		for (i = a.length; i; i -= 1) {
    		    j = Math.floor(Math.random() * i);
    		    x = a[i - 1];
   			    a[i - 1] = a[j];
   		 	    a[j] = x;}
    		};

		function range(start, stop, step) {
    		if (typeof stop == 'undefined') {
        		stop = start;
        		start = 0;
    		}

    		if (typeof step == 'undefined') {
        		step = 1;
    		}

    		if ((step > 0 && start >= stop) || (step < 0 && start <= stop)) {
        		return [];
    		}

    		var result = [];
    		for (var i = start; step > 0 ? i < stop : i > stop; i += step) {
        		result.push(i);
    		}

    		return result;
		};

		var idx = range(A.length) ;
		shuffler(idx) ;
		var shuffle_A = [] ;
		$.map(idx,function(elt){shuffle_A.push(A[elt])}) ;

		var series_type = [] ;
		var nlearningblock = [] ;

		//from shuffle_A, re-build two arrays keeping the pairs:
		for (var i = 0 ; i < shuffle_A.length ; i++) {
			var interm = shuffle_A[i] ;
			var series_type = series_type.concat(interm[0]) ;
			var nlearningblock = nlearningblock.concat(interm[1]) ;
		}
		// We basically obtain this but shuffled: series_type = shuffle([1,2,3,4,5,6,1,2,3,4,5,6,1,2,3,4,5,6,1,2,3,4,5,6]); 
		// and nlearningblock = shuffle([4,4,4,4,4,4,8,8,8,8,8,8,12,12,12,12,12,12,16,16,16,16,16,16,20,20,20,20]);
		// Importantly the order of pairs is preserved.


		// color_cue defines the order of the 12 series pour task1; task2 is simply color_cue[task1]+30:
		var color_cue = shuffle([1,2,3,4,5,6,7,8,9,10,11,12,13,14,15,16,17,18,19,20,21,22,23,24,25,26,27,28,29,30]) ;



		// initialisation values for the dot difference between boxes: two difficulty levels for the perceptual judgements:
		var easy = 60 ;
		var hard = 24 ;

		// Definition of learning blocks.
		// series type 1: FB70   T1 - FB85   T2
		// series type 2: FB70   T1 - NOFB70 T2
		// series type 3: FB70   T2 - NOFB85 T1
		// series type 4: FB85   T1 - NOFB70 T2
		// series type 5: FB85   T2 - NOFB85 T1
		// series type 6: NOFB70 T1 - NOFB85 T2

		// Here we decode the multiple returns of our function design.js:
		var codes = design(nlearningblock,N_series,series_type,easy,hard);
		var accuracy_level = codes[0];
		var fb_type = codes[1];
		var Dots1 = codes[2];
		var Dots2 = codes[3];
		var task = codes[4];
		var position = codes[5];

		// End of Design



		
		

		// Practice trials with a colored task.
		if (practice != 0)
		// if (false)
		{
			
			for (var tr_prac = 0 ; tr_prac < 8 ; tr_prac ++)
			{
				
				
				var check_fullscreen = 
				{    
					type: 'fullscreen',    
					showtext: '<p>You need to be in fullscreen mode to continue the experiment! <br></br> Please click the button below to enter fullscreen mode.<br></br><p>',    
					buttontext: "Continue",
					data: {label: 'fullscreen', trialType: 'fullscreen', trialType: 'practice'}
				};      
				
				
				// here draw randomly nb of dots for practice
			 	var stim1dots = Math.round(Math.random() * 60) + 24; //practice trials are 24 to 61 dots
			   	var stim2dots = 0 ; 

			 	var stim1 = draw_stimulus("myInnerCanvas", stim1dots); // Create stimulus 1
				var stim2 = draw_stimulus("myInnerCanvas2", stim2dots); // Create stimulus 2 //stim 2 is the one with the less dots
			

				// Practice trial
				var practice_trial = 
				{
				type: 'xab',
				stimuli: [[function() {return draw_cue("practice");}, stim1, stim2]], // special color cue for practice trials
				timing_x: fixation_time,
				timing_xab_gap: -1,
				timing_ab: prac_stim_time,
				prompt: '<p style="text-align:center; font-size: 24px">Press Z if the box on the left had more dots. Press M if the box on the right had more dots.</p>',
				timing_response: prac_stim_time,
				data: {trialType: 'practice', label: 'dottedstim', stim1dots: stim1dots, stim2dots: stim2dots},
				timing_post_trial: 0
				};


				// Practice trial (black boxes awaiting response)
				var practice_trial_2 = 
				{
				type: 'doublestim',
				stimuli: [[blankstim1, blankstim2]],
				timing_ab: -1,
				prompt: '<p style="text-align:center; font-size: 24px">Press Z if the box on the left had more dots. Press M if the box on the right had more dots.</p>',
				timing_response: -1,
				data: {trialType: 'practice', label: 'blackboxes'}, //need this for feedback
				timing_post_trial: 0
				};


				// Practice trial choice display (single-stim)
				var practice_choice = 
				{
					type: 'single-stim',
					stimuli: function() 
					{
						var data = jsPsych.data.getLastTrialData();
						var response = JSON.parse(data.key_press);
						var correct = JSON.parse(data.correct);
						
						// Save which stimulus will be used for feedback
						var feedbackStim = "";
						if (correct) {feedbackStim = blankstim1;}
						else         {feedbackStim = blankstim2;}
						
						var responseSide = "none";
						if(response === leftkeydots) // Pressed Z
							responseSide = "left";
						else if (response === rightkeydots) // Pressed M
							responseSide = "right";
						else // If they didn't respond
							feedbackStim = ""; // Display no stimulus during feedback
						
						return draw_choice(responseSide, feedbackStim, "practice");
					},
					timing_stim: prac_choice_display_time,
					timing_response: prac_choice_display_time,
					data: {trialType: 'practice', label: 'choice'},
					choices: ['none'],
					timing_post_trial: 0     
				}; // end of var practice_choice


				
			    var feedback_prac = draw_feedback_rectangle(blankstim3, "practice");
				
				// Practice trial feedback
				var practice_feedback = // because choices=['none'] it considers that it is a lost trial and does not expect a response
				{
				type: 'single-stim',
				stimuli: [[feedback_prac]],
				timing_stim: prac_feedback_trial_time,
				timing_response: prac_feedback_trial_time,
				data: {trialType: 'practice', label: 'feedback'},
				choices: ['none'],
				prompt: function() // Give feedback on correctness of trial in words as well
				{
					var data = jsPsych.data.getLastLastTrialData();
					var correct = JSON.parse(data.correct);	
					var fbornofb = true; // collect here fb or no fb
					if (fbornofb) { // For practice feedback is displayed
						if (correct) {
						return '<p style = "color:black; position: relative; left: 325px; top: -325px; font-size: 40px"><strong>Correct</strong></p>';}         // colored square and correct
						else {return '<p style = "color:black; position: relative; left: 310px; top: -325px; font-size: 40px"><strong>Incorrect</strong></p>';} // colored square and incorrect
						;}
					else { // If no feedback is displayed
						return '';}
				},
				timing_post_trial: inter_trial_interval
				};



				
				experiment.push(check_fullscreen);
				experiment.push(practice_trial);
				experiment.push(practice_trial_2);
				experiment.push(practice_choice);
				experiment.push(practice_feedback);
				
			} // end of for loop practice trials
			



			
			// EXPERIMENT PROPER
			
			// Continue to task instructions
			var begin_task =
			{
				type:"text",
				text:'<p class="instructions">Well done!</p>' +
				'<p class="instructions">In the experiment proper, there will be <strong>two different games represented by two different colors.</strong></p>' +
				'<p class="instructions"><strong>You will not always receive feedback about whether your choice was correct or incorrect.</strong></p>' +
				'<p class="instructions">On some of the games you will receive feedback, on others you will not.</p>' +
				'<p class="instructions"><strong>Please note: not receiving feedback means you will not be told whether you were correct or incorrect on that trial.</strong> It is unrelated to your performance on the trial.</p>' +
				'<p class="instructions"><strong>After learning about the two games, you will be asked to choose which of the two games we will calculate your bonus from</strong>.</p>' +
				'<p class="instructions">The better your performance during the game you choose, the greater your bonus.</p>' +
				'<p class="instructions">Your bonus winnings will solely depend on your performance during the game you choose (and thus not on your performance in the other game).</p>' +
				'<p class="instructions">Press spacebar to continue.</p>',
				data: {label: 'begin_task', trialType: 'begin_task'},
				cont_key: 32
			};

			var begin_task_suite =
			{
				type:"text",
				text:'<p class="instructions">At the end of each block, you will also be asked to <strong>rate your ability</strong> at each game on a rating scale, which will be explained next.</p>' +
				'<p class="instructions"><font color=red><strong>Your bonus winnings will depend both on your performance during the chosen game and on the accuracy of your ability ratings.</strong></font></p>' +
				'<p class="instructions">Press spacebar to continue.</p>',
				data: {label: 'begin_task_suite', trialType: 'begin_task_suite'},
				cont_key: 32
			};

			var confid_prac1 = ['<p class="instructions">A rating scale is shown below. At the end of each block, you will be asked to rate your ability at each game, by choosing any point along the rating scale with your mouse. <br></br> Choose any point on the rating scale and click Submit to continue.</p><br>'];
				
			var confid_prac2 = ["If you think that you performed perfectly at the game, where on the scale would you respond? <br></br>", "If you think that you performed at chance level at the game (i.e. randomly), where on the scale would you respond? <br></br>" ];
				
			var confid_prac3 = ['<p class="instructions">If you thought that you performed perfectly at the game, you should have responded <strong>100 % (perfect)</strong>.</p>' +                        
				'<p class="instructions">If you thought that you performed at chance level at the game (i.e. randomly), you should have responded <strong>50 % (chance)</strong>.</p>' + 
				'<p class="instructions">If you think you performed in between these extremes, you should select a point on the scale according to your performance.</p>' +
				'<p class="instructions">If you understand how to use and take advantage of the whole rating scale, choose any point on the rating scale and click Submit to continue.</p><br>' ];

			var confid_scale = ["50 % (chance)", "60 %", "70 %", "80 %", "90 %", "100 % (perfect)"];

			var confrating_prac1 = 
				{ type: "survey-likert",
				questions: [confid_prac1],
				labels: [[confid_scale]],
				intervals: [[51]],
				show_ticks: false,
				data:{label: 'confrating_prac1', trialType: 'confrating_prac1'}
			    };

			var confrating_prac2 = 
				{      
				type: "survey-likert",
				questions: [confid_prac2],
				labels: [[confid_scale, confid_scale]],
				intervals: [[51,51]],
				show_ticks: false,
				data:{label: 'confrating_prac2', trialType: 'confrating_prac2'}
				};

			var confrating_prac3 = 
				{      
				type: "survey-likert",
				questions: [confid_prac3],
				labels: [[confid_scale]],
				intervals: [[51]],
				show_ticks: false,
				data:{label: 'confrating_prac3', trialType: 'confrating_prac3'}
				};
			
			
			experiment.push(begin_task);
			experiment.push(begin_task_suite);
			experiment.push(confrating_prac1);
			experiment.push(confrating_prac2);
			experiment.push(confrating_prac3);

		
		} // end of if_practice != 0
	



		/////////////// prepare the following learning block

		var learningchoiceleft = math.zeros(accuracy_level.length)._data ;
		var learningchoiceright = math.zeros(accuracy_level.length)._data ;

		/////////////// end of prepare the following learning block



	// store chosen task and the chosen square image per series to avoid closure/timing issues
	var chosenTaskBySeries = [];
	var chosenSquareBySeries = [];
	var chosenCueBySeries = [];
	var chosenColorIndexBySeries = [];
	for (var ser = 0; ser < N_series; ser++)
	

	{
		
		var task_break =
		{
			type:"text",
			text: '<p class="instructions">The experiment proper is divided into blocks <strong>of variable duration.</strong></p>' +
			'<p class="instructions">In each block, you will be presented with two new games (= two new colors).</p>' +
			'<p class="instructions">Remember: While learning about the two games, you will not always be provided feedback about your judgements. You will only receive feedback on some of the games.</p>' +
			'<p class="instructions">Receiving no feedback means you will not be told whether you were correct or incorrect on that trial.</p>' +
			'<p class="instructions">Remember: <strong>At some point, you will be asked to choose which of the two games we will calculate your bonus from.</strong></p>' +
			'<p class="instructions"><font color=red><strong>Your bonus winnings will depend both on your performance during the chosen game and on the accuracy of your ratings.</strong></font></p>' +
			'<p class="instructions">Reminder: <br>If the box on the <strong>left</strong> had more dots, press <strong>Z</strong>.<br> If the box on the <strong>right</strong> had more dots, press <strong>M</strong>.</p>' +
			'<p class="instructions"><br>Please do remain focused along the whole experiment. Press spacebar to begin!</p>', 
			
			data: {label: 'task_break', trialType: 'task_break'},
			cont_key: 32
		};
	

		var task_break2 =
		{
			type:"text",
			text: '<p class="instructions">Your chosen game for bonus and your ability ratings have been recorded! You can now have a break.</p>' +
			'<p class="instructions">Remember: While learning about the two games, you will not always be provided feedback.</p>' +
			'<p class="instructions">Remember: <strong>At some point, you will be asked to choose which of the two games should be used to calculate your bonus winnings.</strong></p>' +
			'<p class="instructions"><font color=red><strong>Your bonus winnings will depend both on your performance during the chosen game and on the accuracy of your ratings.</strong></font></p>' +
			'<p class="instructions">Reminder: <br>If the box on the <strong>left</strong> has more dots, press <strong>Z</strong>.<br> If the box on the <strong>right</strong> has more dots, press <strong>M</strong>.</p>' +
			'<p class="instructions"><br>Press spacebar when you are ready to start the next block.</p>', 
			
			data: {label: 'task_break2', trialType: 'task_break2'},
			cont_key: 32
		};
		
		if (ser > 0)
			{experiment.push(task_break2);}
		else 
			{experiment.push(task_break);}



		  	var ind = [0] ;
		  	for (i = 0; i < ser; i++) {
			var ind = ind.concat(nlearningblock[i]) ;
			}


		    for (var tr = 0 ; tr < nlearningblock[ser] ; tr++) // For nlearningblock trials, do all 4 plugins (trial, trial_2, choice, feedback)
		  	// for (var tr = 0 ; tr < 0 ; tr++)
			{

				var indice = ind.reduce(function(x,y){return x+y}) + tr ;
		  		//this is equivalent to: var indice = ser*(nlearningblock)+tr ;

		   		var check_fullscreen2 = 
		  	 	{    
		  	 		type: 'fullscreen',    
		 	  		showtext: '<p>You need to be in fullscreen mode to continue the experiment! <br></br> Please click the button below to enter fullscreen mode.<br></br><p>',    
		  	 		buttontext: "Continue",
		  	 		data: {label: 'fullscreen', trialType: 'LB', fbtype: fb_type[indice], seriesnb: ser, trialnbinLB: tr, 
		  	 		seriestype: series_type[ser], accuracylevel: accuracy_level[indice], currenttask: task[indice]}
		  	 	};      


				var stim1 = draw_stimulus("myInnerCanvas",Dots1[indice]); // stim1 has to be the one with more dots for correct/incorr to be displayed properly
				var stim2 = draw_stimulus("myInnerCanvas2",Dots2[indice]);


				// Regular trial (xab) task cue + stim
				
				if      (task[indice] === 1) {
					var cue              = draw_cue(color_cue[ser])   ;
					var blankstim1_color = draw_blankstimulus_color("myInnerCanvas" ,color_cue[ser]);
					var blankstim2_color = draw_blankstimulus_color("myInnerCanvas2",color_cue[ser]);}
				else if (task[indice] === 2) {
					var cue              = draw_cue(color_cue[ser]+N_series);
					var blankstim1_color = draw_blankstimulus_color("myInnerCanvas" ,color_cue[ser]+N_series);
					var blankstim2_color = draw_blankstimulus_color("myInnerCanvas2",color_cue[ser]+N_series);}

				if      (position[indice] === 1) {var pos = 1 ;}
				else if (position[indice] === 2) {var pos = 2 ;}



				var trial = 
				{
				type: 'xabposition',
				stimuli: [[cue, stim1, stim2]],
				pos: [pos],
				timing_x: fixation_time,
				timing_xab_gap: -1,
				timing_ab: stim_time, // Shorter stimulus presentation in main experiment
				prompt: '',
				timing_response: stim_time,
				data: {fbtype: fb_type[indice], seriesnb: ser, trialnbinLB: tr, seriestype: series_type[ser], accuracylevel: accuracy_level[indice], 
					currenttask: task[indice], stim1dots: Dots1[indice], stim2dots: Dots2[indice], trialType: 'LB', label: 'dottedstim'},
				timing_post_trial: 0
				};


				// black boxes until response
				var trial_2 = 
				{
				type: 'doublestim',
				stimuli: [[blankstim1, blankstim2]],//[[blankstim1_color, blankstim2_color]],
				timing_response: -1,
				prompt: '',
				data: {accuracylevel: accuracy_level[indice], fbtype: fb_type[indice], 
					seriesnb: ser, trialnbinLB: tr, seriestype: series_type[ser], currenttask: task[indice], 
					trialType: 'LB', label: 'blackboxes'}, //need this for feedback
				timing_post_trial: 0
				};



				// this part is created before the participant even responds, when the for loop runs entirely at the beginning, for the choice:
				if (task[indice] === 1) {
					learningchoiceleft[indice]  = draw_choice("left",  blankstim1, color_cue[ser]); 
					learningchoiceright[indice] = draw_choice("right", blankstim2, color_cue[ser]);}
				else if (task[indice] === 2) {
					learningchoiceleft[indice]  = draw_choice("left",  blankstim1, color_cue[ser]+N_series); 
					learningchoiceright[indice] = draw_choice("right", blankstim2, color_cue[ser]+N_series);}
				

				var trial_choice = 
				{
				type: 'single-stim',
				stimuli: function()
				{
						var data = jsPsych.data.getLastTrialData();
						var response = JSON.parse(data.key_press);
						if(response === leftkeydots) // Pressed Z
							{var choice = learningchoiceleft[0];
								learningchoiceleft = learningchoiceleft.slice(1,learningchoiceleft.length);
								learningchoiceright = learningchoiceright.slice(1,learningchoiceright.length);
								return choice ;}
		
						else if (response === rightkeydots) // Pressed M
							{var choice = learningchoiceright[0] ;
								learningchoiceleft = learningchoiceleft.slice(1,learningchoiceleft.length);
								learningchoiceright = learningchoiceright.slice(1,learningchoiceright.length);
								return choice ;}
				},
				timing_stim: choice_display_time,
				timing_response: choice_display_time,
				choices: ['none'],
				data: {accuracylevel: accuracy_level[indice], fbtype: fb_type[indice], 
					seriesnb: ser, trialnbinLB: tr, seriestype: series_type[ser], currenttask: task[indice], trialType: 'LB', label: 'choice'},
				timing_post_trial: 0
				};




				// fbsquare is for rectangle of feedback of a given color:
				if (task[indice] === 1)      {var fbsquare = draw_feedback_rectangle(blankstim3, color_cue[ser]   );}
				else if (task[indice] === 2) {var fbsquare = draw_feedback_rectangle(blankstim3, color_cue[ser]+N_series);}

				// feedback

				if (fb_type[indice] === 1) { // display fb
				var trial_feedback = // because choices=['none'] it considers that it is a lost trial and does not expect for a response
				{
				type: 'single-stim',
				stimuli: [[fbsquare]],
				timing_stim: feedback_trial_time,
				timing_response: feedback_trial_time,
				choices: ['none'],
				prompt: function() // Give feedback on correctness of trial in words as well
				{
				    var data = jsPsych.data.getLastLastTrialData(); // correct depends on plug-in n-2
					var correct = JSON.parse(data.correct);	
					if (correct) {
					return '<p style = "color:black; position: relative; left: 325px; top: -325px; font-size: 40px"><strong>Correct</strong></p>';}// colored square and correct
					else {return '<p style = "color:black; position: relative; left: 310px; top: -325px; font-size: 40px"><strong>Incorrect</strong></p>';} // colored square and incorrect
				},
				data: {accuracylevel: accuracy_level[indice], seriesnb: ser, trialnbinLB: tr, seriestype: series_type[ser], 
					fbtype: fb_type[indice], currenttask: task[indice], trialType: 'LB', label: 'feedback'},
				timing_post_trial: inter_trial_interval
				};
				}

				else if (fb_type[indice] === 0) { // display no fb
				var trial_feedback = // because choices=['none'] it considers that it is a lost trial and does not expect for a response
				{
				type: 'single-stim',
				stimuli: [[fbsquare]],
				timing_stim: feedback_trial_time,
				timing_response: feedback_trial_time,
				choices: ['none'],
				prompt: function() // Give feedback on correctness of trial in words as well
				{
				    var data = jsPsych.data.getLastLastTrialData();
					var correct = JSON.parse(data.correct);	
					if (correct) {
					return '';}// colored square and correct
					else {return '';} // colored square and incorrect
				;},
				data: {accuracylevel: accuracy_level[indice], seriesnb: ser, 
					trialnbinLB: tr, seriestype: series_type[ser], fbtype: fb_type[indice], 
					currenttask: task[indice], trialType: 'LB', label: 'feedback'},
				timing_post_trial: inter_trial_interval
				};
				}



				

				experiment.push(check_fullscreen2);
				experiment.push(trial);             // task cue + stim
				experiment.push(trial_2);           // black boxes until response
				experiment.push(trial_choice);      // colored framed square around choice
				experiment.push(trial_feedback);    // feedback


			} // end of trials learning block loop



				


			// Task choice at the end of series (block): 

			var task1square = draw_taskchoice1(color_cue[ser]   );
			var task2square = draw_taskchoice2(color_cue[ser]+N_series);

			var task1squarerating = draw_taskrating(color_cue[ser]   );
			var task2squarerating = draw_taskrating(color_cue[ser]+N_series);

			var which_task = 
			{
			type: 'xabwhichtask',
			stimuli: [[function() {return draw_cue("white");}, task1square, task2square]], // draw_cue("white") will be invisible(1ms), it is here just because we use the xab plugin
			timing_x: 1,
			timing_xab_gap: -1,
			left_key: 37, // different keys than for dots choice
			right_key: 39,
			timing_ab: -1,
			prompt: '<p style = "text-align: center; font-size: 24px">Which game should be used to calculate your bonus? <br></br> Game on the left (press Left arrow key) or game on the right (press Right arrow key)</p>',
			timing_response: -1,
			data: {trialType: 'whichtask', label: 'whichtask', seriesnb: ser, seriestype: series_type[ser]},
			timing_post_trial: inter_trial_interval*2 // it needs to have the time to load stuff for the following
			};

			// record chosen task for this series when which_task finishes
			(function(seriesIndex, tsq1, tsq2, tr1, tr2, cc){
				which_task.on_finish = function(data) {
					var resp = data.key_press;
					if (typeof resp === 'string') {
						try { resp = JSON.parse(resp); } catch(e) { /* keep as string */ }
					}
					if (resp === leftkeytask || resp === 37 || Number(resp) === leftkeytask) {
						chosenTaskBySeries[seriesIndex] = 1;
						chosenSquareBySeries[seriesIndex] = tsq1;
						chosenCueBySeries[seriesIndex] = tr1;
						chosenColorIndexBySeries[seriesIndex] = cc;
					} else {
						chosenTaskBySeries[seriesIndex] = 2;
						chosenSquareBySeries[seriesIndex] = tsq2;
						chosenCueBySeries[seriesIndex] = tr2;
						chosenColorIndexBySeries[seriesIndex] = cc + N_series;
					}
				};
			})(ser, task1square, task2square, task1squarerating, task2squarerating, color_cue[ser]);

			experiment.push(which_task);

				// --- TEST BLOCK: 6 trials from the chosen task (no feedback) ---
				// Prepare arrays of stimuli for this series separated by task (1 vs 2).
				var seriesStart = ind.reduce(function(x,y){return x+y});
				var testStimT1 = [];
				var testStimT2 = [];
				for (var tti = 0; tti < nlearningblock[ser]; tti++) {
					var globalIdx = seriesStart + tti;
					// build stimuli for this trial
					var s1 = draw_stimulus("myInnerCanvas", Dots1[globalIdx]);
					var s2 = draw_stimulus("myInnerCanvas2", Dots2[globalIdx]);
					var tp = position[globalIdx];
					// create colored blank stimuli that match each task's cue color
					if (task[globalIdx] === 1) {
						var b1_color = draw_blankstimulus_color("myInnerCanvas", color_cue[ser]);
						var b2_color = draw_blankstimulus_color("myInnerCanvas2", color_cue[ser]);
						var b1_inner = draw_blankstimulus("myInnerCanvas");
						var b2_inner = draw_blankstimulus("myInnerCanvas2");
						testStimT1.push({stim1: s1, stim2: s2, blank1_color: b1_color, blank2_color: b2_color, blank1_inner: b1_inner, blank2_inner: b2_inner, pos: tp});
					} else {
						var b1_color = draw_blankstimulus_color("myInnerCanvas", color_cue[ser] + N_series);
						var b2_color = draw_blankstimulus_color("myInnerCanvas2", color_cue[ser] + N_series);
						var b1_inner = draw_blankstimulus("myInnerCanvas");
						var b2_inner = draw_blankstimulus("myInnerCanvas2");
						testStimT2.push({stim1: s1, stim2: s2, blank1_color: b1_color, blank2_color: b2_color, blank1_inner: b1_inner, blank2_inner: b2_inner, pos: tp});
					}
				}

				// Counters for shifting through chosen-task stimuli at runtime
				var _testShiftT1 = 0;
				var _testShiftT2 = 0;

				// Create 6 test trials (each: cue+stim, black boxes until response, choice display)
				for (var ttest = 0; ttest < 6; ttest++) {
					(function(tsq1, tsq2, tr1, tr2, cc, seriesIndex){
						var pairForThisTrial = null;
						var test_trial = 
						{
						type: 'xabposition',
						// use the same left/right keys as the learning trials (Z/M)
						left_key: leftkeydots,
						right_key: rightkeydots,
						stimuli: [[
							function() {
								var chosen = chosenTaskBySeries[seriesIndex] || 1;
								console.log('TEST_CUE', {ser: seriesIndex, chosen_from_array: chosen, chosenCueExists: !!chosenCueBySeries[seriesIndex]});
								// prefer the rating-style square (tr1/tr2) so the cue matches the rating display
								return (chosen === 1 ? tr1 : tr2) || chosenCueBySeries[seriesIndex] || chosenSquareBySeries[seriesIndex] || (chosen === 1 ? draw_taskchoice1(cc) : draw_taskchoice2(cc+N_series));
							},
							function() {
								if (pairForThisTrial === null) {
									var chosen = chosenTaskBySeries[seriesIndex] || 1;
									if (chosen === 1) pairForThisTrial = testStimT1.length ? testStimT1.shift() : null;
									else pairForThisTrial = testStimT2.length ? testStimT2.shift() : null;
								}
								return pairForThisTrial ? pairForThisTrial.stim1 : draw_stimulus("myInnerCanvas", easy);
							},
							function() {
								return pairForThisTrial ? pairForThisTrial.stim2 : draw_stimulus("myInnerCanvas2", 0);
							}
						]],
						pos: [function(){
							var p = pairForThisTrial ? pairForThisTrial.pos : 1;
							return p;
						}],
						timing_x: fixation_time,
						timing_xab_gap: -1,
						timing_ab: stim_time,
						prompt: '',
						timing_response: stim_time,
						data: {trialType: 'test', label: 'dottedstim', seriesnb: seriesIndex},
						timing_post_trial: 0
						};

						var test_trial_2 = 
						{
						type: 'doublestim',
						stimuli: [[function() {
								return pairForThisTrial ? [pairForThisTrial.blank1_color, pairForThisTrial.blank2_color] : [draw_blankstimulus("myInnerCanvas"), draw_blankstimulus("myInnerCanvas2")];
							}]],
						timing_response: -1,
						prompt: '',
						data: {trialType: 'test', label: 'blackboxes', seriesnb: seriesIndex},
						timing_post_trial: 0
						};

						var test_choice = 
						{
						type: 'single-stim',
						stimuli: function() {
							var last = jsPsych.data.getLastTrialData();
							var response = last.key_press;
							if (typeof response === 'string') {
								try { response = JSON.parse(response); } catch(e) { /* keep as string */ }
							}
							var responseSide = 'none';
							if (response === leftkeydots || Number(response) === leftkeydots) responseSide = 'left';
							else if (response === rightkeydots || Number(response) === rightkeydots) responseSide = 'right';

							var chosenForChoice = chosenTaskBySeries[seriesIndex] || 1;
							// use stored chosenColorIndex if available, otherwise compute from captured cc
							var taskColorForChoice = (typeof chosenColorIndexBySeries[seriesIndex] !== 'undefined') ? chosenColorIndexBySeries[seriesIndex] : ((chosenForChoice === 1) ? cc : (cc + N_series));
							console.log('TEST_CHOICE', {ser: seriesIndex, chosen_from_array: chosenForChoice, chosenColorIndex: chosenColorIndexBySeries[seriesIndex], response: response, responseSide: responseSide, taskColorForChoice: taskColorForChoice, pairExists: !!pairForThisTrial});

							if (responseSide === 'left') {
								return draw_choice('left', pairForThisTrial ? pairForThisTrial.blank1_inner : draw_blankstimulus("myInnerCanvas"), taskColorForChoice);
							} else if (responseSide === 'right') {
								return draw_choice('right', pairForThisTrial ? pairForThisTrial.blank2_inner : draw_blankstimulus("myInnerCanvas2"), taskColorForChoice);
							} else {
								// no response: highlight the chosen task side
								if (chosenForChoice === 1) return draw_choice('left', pairForThisTrial ? pairForThisTrial.blank1_inner : draw_blankstimulus("myInnerCanvas"), taskColorForChoice);
								else return draw_choice('right', pairForThisTrial ? pairForThisTrial.blank2_inner : draw_blankstimulus("myInnerCanvas2"), taskColorForChoice);
							}
						},
						timing_stim: choice_display_time,
						timing_response: choice_display_time,
						choices: ['none'],
						data: {trialType: 'test', label: 'choice', seriesnb: seriesIndex},
						timing_post_trial: 0
						};

						experiment.push(test_trial);
						experiment.push(test_trial_2);
						experiment.push(test_choice);
					})(task1square, task2square, task1squarerating, task2squarerating, color_cue[ser], ser);
				}
				// --- END TEST BLOCK --- 


			// Global task ability ratings for the two tasks of the block. We put the 2 scales on the same page.
			
			var confratingscaletasks = 
			{      
			type: "survey-likert-task",
			questions: [['<p style = "text-align: center; font-size: 28px">Rate your overall ability at the above game</p>','<p style = "text-align: center; font-size: 28px">Rate your overall ability at the above game</p>']],
			labels: [[["50 % (chance)", "60 %", "70 %", "80 %", "90 %", "100 % (perfect)"], ["50 % (chance)", "60 %", "70 %", "80 %", "90 %", "100 % (perfect)"]]],
			show_ticks: false,
			intervals: [[51,51]],
			stimuli: [[task2squarerating,task1squarerating]], // task2 est au top task1 est au bottom
			data: {trialType: 'rating', label: 'rating', seriesnb: ser, seriestype: series_type[ser]}
			};

			experiment.push(confratingscaletasks);


	} // end of series loop
	
} // end of if any trials


return experiment;
} // end of function

// Add a safe Pipe/save trial at the end of the timeline.
// If the Pipe plugin is available, use it. Otherwise fall back to posting to savedata.php.
(function(){
	try {
		var subject_id = (typeof jsPsych !== 'undefined' && jsPsych.randomization && jsPsych.randomization.randomID) ? jsPsych.randomization.randomID(10) : ('sub_' + Math.random().toString(36).slice(2,12));
		var filename = subject_id + '.csv';

		// detect Pipe plugin availability (supports several possible registrations)
		var pipePluginAvailable = false;
		var pipePluginName = null;
		if (typeof jsPsychPipe !== 'undefined') { pipePluginAvailable = true; pipePluginName = jsPsychPipe; }
		else if (typeof jsPsych !== 'undefined' && jsPsych.plugins) {
			if (jsPsych.plugins['jspsych-pipe']) { pipePluginAvailable = true; pipePluginName = 'jspsych-pipe'; }
			else if (jsPsych.plugins['pipe']) { pipePluginAvailable = true; pipePluginName = 'pipe'; }
		}

		if (pipePluginAvailable) {
			var save_data = {
				type: pipePluginName,
				action: 'save',
				experiment_id: 'jJk2sLMjzo2l',
				filename: filename,
				data_string: function(){ return jsPsych.data.get().csv(); }
			};
			if (typeof experiment !== 'undefined' && Array.isArray(experiment)) {
				experiment.push(save_data);
			}
		} else {
			// fallback trial: send CSV to local savedata.php via POST
			var save_data_fallback = {
				type: 'single-stim',
				stimuli: [[function(){ return '<p>Saving data...</p>'; }]],
				timing_stim: 1000,
				timing_response: 1000,
				choices: ['none'],
				data: { label: 'save_fallback' },
				on_start: function(trial) {
					try {
						var body = new URLSearchParams();
						body.append('table', 'Pilot1');
						body.append('json', jsPsych.data.get().json());
						// optional metadata
						body.append('opt_data', JSON.stringify({ subject_id: subject_id }));
						fetch('savedata.php', { method: 'POST', body: body })
						.then(function(r){ return r.text(); })
						.then(function(txt){ console.log('fallback save response:', txt); })
						.catch(function(err){ console.warn('fallback save failed', err); });
					} catch(e) { console.warn('fallback save on_start error', e); }
				}
			};
			if (typeof experiment !== 'undefined' && Array.isArray(experiment)) {
				experiment.push(save_data_fallback);
			}
		}
	} catch(e) { console.warn('Add Pipe/save trial failed', e); }
})();