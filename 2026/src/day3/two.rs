use std::collections::HashSet;
use std::fs::read_to_string;

fn main() {
    let now = std::time::Instant::now();
    let file = read_to_string("./input/day3.txt").unwrap();
    let mut trees: HashSet<(i32, i32)> = HashSet::new();
    let lines = file.lines().into_iter();
    let mut squares = 0;

    for (y, line) in lines.enumerate() {
        for (x, char) in line.char_indices() {
            if char == '#' {
                trees.insert((x.try_into().unwrap(), y.try_into().unwrap()));
            }
        }
    }

    println!("There are {} trees", trees.len());

    for &(x, y) in &trees {
        for &(nx, ny) in &trees {
            if ny >= y && nx > x {
                let dx = nx - x;
                let dy = ny - y;
                if (dx != 0 || dy != 0)
                    && trees.contains(&(x - dy, y + dx))
                    && trees.contains(&(nx - dy, ny + dx))
                {
                    squares += 1;
                }
            }
        }
    }

    println!("There are {} squares among them", squares);
    let elapsed = now.elapsed();
    println!("Took {:.2?}", elapsed);
}
