use std::fs::read_to_string;

fn main() {
    let file = read_to_string("./input/day2.txt").unwrap();
    let mut next: char = file.chars().into_iter().next().unwrap(); // the character we are going to
    let mut last_pos = 0; // the index of the last character we're heading from 
    let mut awaiting: bool = false; // if we are awaiting the next instruction
    let mut distance = 0; // the total distance

    for (i, char) in file.char_indices() {
        if i == 0 {
            continue;
        }
        if next == char {
            println!("Arrived at {} in {} steps!", char, i - last_pos);
            distance += i - last_pos;
            awaiting = true;
            continue;
        } else if awaiting {
            println!("Going to {} next...", char);
            awaiting = false;
            next = char;
            last_pos = i;
            continue;
        } else {
            println!("Going to {}...", next);
            continue;
        }
    }
    println!("{}", distance)
}
