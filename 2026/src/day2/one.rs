use std::fs::read_to_string;

static COLORS: [char; 6] = ['r', 'o', 'y', 'g', 'b', 'v'];

fn main() {
    let file = read_to_string("./input/day2.txt").unwrap();

    let mut index: usize = 0;
    let mut distance: usize = 0;

    for char in file.trim_end().chars() {
        loop {
            println!("{} {}", COLORS[index % 6], char);
            if COLORS[index % 6] == char {
                distance = index;
                index += 1;
                break;
            } else {
                index += 1;
                continue;
            }
        }
    }

    println!("{}", distance);
}
