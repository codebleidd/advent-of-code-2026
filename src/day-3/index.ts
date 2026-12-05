const pathToForestMap = `${__dirname}/forestMap.txt`;
const TREE_SIGN = "#";

// Get Forest Map from file
const forestMapRaw = Bun.file(pathToForestMap);
const forestMap = await forestMapRaw.text();

const main = async () => {
	const forestMapRows = forestMap.split("\n");
	let squareCount = 0;

	// For every line in the array of text
	for (let i = 0; i < forestMapRows.length; i++) {
		const forestRow = forestMapRows[i]!;

		for (let j = 0; j < forestRow?.length; j++) {
			const currentCharIsTree = forestRow[j] === TREE_SIGN;

			if (!currentCharIsTree) {
				continue;
			}

			let nextIndex = j;

			while (nextIndex > -1) {
				nextIndex = forestRow.indexOf(TREE_SIGN, nextIndex + 1);

				if (nextIndex === -1) {
					console.log("No more trees found in this row");
				}
				const delta = nextIndex - j;
				const position1 = [i + delta, j] as const;
				const position2 = [i + delta, j + delta] as const;

				if (
					forestMapRows[position1[0]]?.[position1[1]] === TREE_SIGN &&
					forestMapRows[position2[0]]?.[position2[1]] === TREE_SIGN
				) {
					squareCount += 1;
				}
			}
		}
	}
	console.log({ squareCount });
};

main();
