import { readFileSync } from "node:fs";
import { join } from "node:path";

const getIdsFromFile = (rawFileSrc: string) => {
	const fileSrc = join(__dirname, rawFileSrc);
	const file = readFileSync(fileSrc, { encoding: "utf8" });

	return file;
};

const getIdOccurenceCountMap = (idList: string[]) => {
	const occurenceMap = new Map();

	for (const id of idList) {
		const currentCount = occurenceMap.get(id) || 0;
		occurenceMap.set(id, currentCount + 1);
	}

	return occurenceMap;
};

function main() {
	// 1. Import the numbers from dataset.txt file
	const file = getIdsFromFile("/dataset.txt");

	// 2. Parse the content, every line is an ID
	const idList = file.split("\n");

	// 3. Find top 3 and last 3
	const idOccurenceCountMap = getIdOccurenceCountMap(idList);
	// const occurenceObjectList = [...idOccurenceCountMap].map(([id, value]) => ({
	// 	id,
	// 	value,
	// }));

	const top3Objects = [...idOccurenceCountMap]
		.toSorted(([,a], [,b]) => {
			return b - a;
		})
		.slice(0, 3);

	const last3Objects = [...idOccurenceCountMap]
		.toSorted(([,a], [,b]) => {
			return a - b;
		})
		.slice(0, 3);

	// 4. Multiply the result IDs
	const resultTop3 = top3Objects.reduce((prev, curr) => {
		return prev * Number(curr[0]);
	}, 1);
	const resultLast3 = last3Objects.reduce((prev, curr) => {
		return prev * Number(curr[0]);
	}, 1);

	console.log({
		top3ObjectsCheck: resultTop3 === 76923790,
		last3ObjectsCheck: resultLast3 === 117046800,
	});

	console.log({ resultTop3, resultLast3 });
	if (resultTop3 === 76923790 && resultLast3 === 117046800) {
		console.log("✅ Test passed");
	} else {
		throw new Error("❌ Test failed");
	}
}

main();
