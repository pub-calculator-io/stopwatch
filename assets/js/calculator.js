let stopwatchInterval;
let isRunning = false;
let startTime = 0;
let elapsedTime = 0;
let laps = [];
let isStopped = false;

const minutesDiv = _('stopwatchMinutes');
const secondsDiv = _('stopwatchSeconds');
const millisecondsDiv = _('stopwatchMilliseconds');
const lapsList = _('lapsList');
const lapButton = _('additional-action-button');
const startButton = _('action-button');

const formatTime = (time) => {
	const minutes = Math.floor(time / 60000).toString().padStart(2, '0');
	const seconds = Math.floor((time % 60000) / 1000).toString().padStart(2, '0');
	const milliseconds = Math.floor((time % 1000) / 10).toString().padStart(2, '0');
	return { minutes, seconds, milliseconds };
};

const updateDisplay = (time) => {
	const { minutes, seconds, milliseconds } = formatTime(time);
	minutesDiv.innerText = minutes;
	secondsDiv.innerText = seconds;
	millisecondsDiv.innerText = milliseconds;
};

function calculate() {
	if (isRunning){
		if(laps.length > 0){
			Lap();
		}
		stop();
	}
	else {
		startButton.innerText = "Stop";
		lapButton.innerText = "Lap";
		isStopped = false;
		isRunning = true;
		startTime = Date.now() - elapsedTime;

		stopwatchInterval = setInterval(() => {
			elapsedTime = Date.now() - startTime;
			updateDisplay(elapsedTime);
		}, 10);
	}
}

function stop() {
	if (!isRunning) return;
	startButton.innerText = "Start";
	lapButton.innerText = "Reset";
	isRunning = false;
	isStopped = true;
	clearInterval(stopwatchInterval);
}

function reset() {
	stop();
	elapsedTime = 0;
	laps = [];
	updateDisplay(0);
	lapsList.innerHTML = '';
}

function Lap(){
	if (!isRunning && !isStopped) return;
	if(isStopped) {
		reset();
	} else {
		const currentTime = elapsedTime;
		const lapTime = laps.length === 0 ? currentTime : currentTime - laps.reduce((acc, lap) => acc + lap.lapTime, 0);

		const lap = {
			name: `Lap ${laps.length + 1}`,
			lapTime: lapTime,
			totalTime: currentTime
		};
		laps.push(lap);
		const lapHtml = `
			<td class="semibold">${lap.name}</td>
			<td>${formatTime(lap.lapTime).minutes}:${formatTime(lap.lapTime).seconds}:${formatTime(lap.lapTime).milliseconds}</td>
			<td>${formatTime(lap.totalTime).minutes}:${formatTime(lap.totalTime).seconds}:${formatTime(lap.totalTime).milliseconds}</td>
		`;

		const lapRow = document.createElement('tr');
		lapRow.innerHTML = lapHtml;
		lapsList.appendChild(lapRow);
		updateLapHighlights();
	}
}

function updateLapHighlights() {
	const rows = lapsList.querySelectorAll('tr');
	if (laps.length < 2) return;

	let minTime = Math.min(...laps.map(lap => lap.lapTime));
	let maxTime = Math.max(...laps.map(lap => lap.lapTime));

	rows.forEach(row => {
		row.classList.remove('fastest', 'slowest');
	});

	laps.forEach((lap, index) => {
		if (lap.lapTime === minTime) {
			rows[index].classList.add('fastest');
		}
		if (lap.lapTime === maxTime) {
			rows[index].classList.add('slowest');
		}
	});
}