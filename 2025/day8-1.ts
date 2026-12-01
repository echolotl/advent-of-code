import input from "./input/day8.txt";

type Point3D = {
  x: number;
  y: number;
  z: number;
};

const rows: string[] = input.trim().split("\n");
var points: Point3D[] = rows.map((row) => {
  const [x, y, z] = row.split(",").map((n) => parseInt(n));
  if (
    x === undefined ||
    y === undefined ||
    z === undefined ||
    isNaN(x) ||
    isNaN(y) ||
    isNaN(z)
  ) {
    throw new Error(`Invalid point: ${row}`);
  }
  return { x, y, z };
}) || [{ x: 0, y: 0, z: 0 }];

var pointsMap: Map<Point3D, Point3D> = new Map();

function getDistance(p1: Point3D, p2: Point3D): number {
  return Math.sqrt(
    (p1.x - p2.x) ** 2 + (p1.y - p2.y) ** 2 + (p1.z - p2.z) ** 2,
  );
}

function getClosestPoint(pointIndex: number): Point3D | undefined {
  var distances = points.map((p, index) => {
    if (pointIndex === index) return Infinity;
    return getDistance(points[pointIndex], p);
  });

  const minDistance = Math.min(...distances);
  const closestIndex = distances.indexOf(minDistance);
  return points[closestIndex];
}

for (let i = 0; i < points.length; i++) {
  if (points[i] === null || points[i] === undefined) continue;

  pointsMap.set(points[i], getClosestPoint(i)!);
}

// make circuits from connected points
var circuits: Point3D[][] = [];
var visited: Set<Point3D> = new Set();

for (let [startPoint, nextPoint] of pointsMap.entries()) {
  if (visited.has(startPoint)) continue;

  var circuit: Point3D[] = [];
  var currentPoint: Point3D | undefined = startPoint;

  while (currentPoint && !visited.has(currentPoint)) {
    visited.add(currentPoint);
    circuit.push(currentPoint);
    currentPoint = pointsMap.get(currentPoint);
  }

  if (circuit.length > 0) {
    circuits.push(circuit);
  }

  console.log(`Found circuit of length ${circuit.length}`);
}
