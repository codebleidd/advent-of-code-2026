const pathToForestMap = `${__dirname}/forestMap.txt`;
const TREE_SIGN = "#";

// Get Forest Map from file

const getForestMap = async () => {
	const forestMapRaw = Bun.file(pathToForestMap);
	const forestMap = await forestMapRaw.text();
	const forestMapRows = forestMap.split("\n").map((i) => [...i]);

	return forestMapRows;
};

const getSquareCount = (forestMap: string[][], rowDelta = 0): number => {
	let squareCount = 0;

	// For every line in the array of text
	for (let i = 0; i < forestMap.length; i++) {
		const forestRow = forestMap[i];

		if (!forestRow) {
			continue;
		}

		for (let j = 0; j < forestRow?.length; j++) {
			const currentCharIsTree = forestRow[j] === TREE_SIGN;

			if (!currentCharIsTree) {
				continue;
			}

			let nextIndex = j;

			while (nextIndex > -1) {
				const forestRowWithDelta = forestMap[i + rowDelta];

				if (!forestRowWithDelta) {
					nextIndex = -1;
					continue;
				}

				nextIndex = forestRowWithDelta.indexOf(TREE_SIGN, nextIndex + 1);

				const sideLength = [rowDelta, nextIndex - j] as const;

				const vertexA = [i, j] as const;
				const vertexB = [i + sideLength[0], j + sideLength[1]] as const;

				const vertexC = [
					vertexA[0] + sideLength[1],
					vertexA[1] - sideLength[0],
				] as const;

				const vertexD = [
					vertexB[0] + sideLength[1],
					vertexB[1] - sideLength[0],
				] as const;

				if (
					forestMap[vertexC[0]]?.[vertexC[1]] === TREE_SIGN &&
					forestMap[vertexD[0]]?.[vertexD[1]] === TREE_SIGN
				) {
					squareCount += 1;
				}
			}
		}
	}

	return squareCount;
};

const solutionPart1 = async () => {
	const forestMap = await getForestMap();
	const squareCount = getSquareCount(forestMap);
	console.log({ squareCount });
};

async function solutionPart2() {
	const forestMap = await getForestMap();
	let forestMapRowCount = forestMap.length;
	let countForRotation = 0;

	while (forestMapRowCount > -1) {
		countForRotation += getSquareCount(forestMap, forestMapRowCount);
		forestMapRowCount -= 1;
	}

	console.log({ countForRotation });
}

solutionPart1();
solutionPart2();
