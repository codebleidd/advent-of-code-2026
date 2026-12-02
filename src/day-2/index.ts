const pathToRobotProgram = `${__dirname}/travelInput.txt`;
const pathToRobotPathPattern = `${__dirname}/pathPattern.txt`;

const partOne = async () => {
	// Get Robot Program from file
	const robotProgramRaw = Bun.file(pathToRobotProgram);
	const robotProgram = await robotProgramRaw.text();

	// Get the repeating path pattern for Robot
	const robotPathPatternRaw = Bun.file(pathToRobotPathPattern);
	let robotPathPattern = await robotPathPatternRaw.text();

	let distance = 0;

	for (const letter of robotProgram) {
		// Remove first letter an put it at the end
		// This way we are sure that when path is for example `rr`, we do not not get stuck at index 0
		robotPathPattern = robotPathPattern.slice(1) + robotPathPattern.slice(0, 1);

		const nextOccurenceIndex = robotPathPattern.indexOf(letter);

		// Add 1 to the distance so we calculate compasate for remove index
		distance += nextOccurenceIndex + 1;
		robotPathPattern =
			robotPathPattern.slice(nextOccurenceIndex) +
			robotPathPattern.slice(0, nextOccurenceIndex);
	}

	console.log({ robotPathPattern, distance });
};

const partTwo = async () => {
	// Get Robot Program from file
	const robotProgramRaw = Bun.file(pathToRobotProgram);
	let robotProgram = await robotProgramRaw.text();
	const programLength = robotProgram.length;
	const setOfProgramLetters = new Set([...robotProgram]);

	// Get the repeating path pattern for Robot
	const robotPathPatternRaw = Bun.file(pathToRobotPathPattern);
	let robotPathPattern = await robotPathPatternRaw.text();

	let distance = 0;

	for (let i = 0; i < programLength; i++) {
		// Remove first letter an put it at the end
		// This way we are sure that when path is for example `rr`, we do not not get stuck at index 0
		robotPathPattern = robotPathPattern.slice(1) + robotPathPattern.slice(0, 1);

		const nextOccurenceDistance = [...setOfProgramLetters]
			.map((letter) => {
				if (robotProgram.indexOf(letter) < 0) {
					setOfProgramLetters.delete(letter);
					return { letter, index: -1 };
				}
				return { letter, index: robotPathPattern.indexOf(letter) };
			})
			.sort((a, b) => b!.index - a!.index)[0];

		robotProgram = robotProgram.replace(
			nextOccurenceDistance?.letter || "",
			"",
		);

		const nextOccurenceIndex = nextOccurenceDistance?.index || 0;

		// Add 1 to the distance so we calculate compasate for remove index
		distance += nextOccurenceIndex + 1;
		robotPathPattern =
			robotPathPattern.slice(nextOccurenceIndex) +
			robotPathPattern.slice(0, nextOccurenceIndex);
	}

	console.log({ robotPathPattern, distance });
};

partOne();
partTwo();
