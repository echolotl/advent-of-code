use std::fs::read_to_string;

fn main() {
    let file = read_to_string("./input/day3.txt").unwrap();
    let mut trees: Vec<(usize, usize)> = vec![];
    let lines = file.lines().into_iter();
    let mut squares = 0;

    for (y, line) in lines.enumerate() {
        for (x, char) in line.char_indices() {
            if char == '#' {
                trees.push((x, y));
            }
        }
    }

    println!("There are {} trees", trees.len());

    for &(x, y) in &trees {
        for &(nx, ny) in &trees {
            if ny == y && nx > x {
                let length = nx - x;
                if trees.contains(&(x, y + length)) && trees.contains(&(nx, y + length)) {
                    squares += 1;
                }
            }
        }
    }

    println!("There are {} squares among them", squares)
}
