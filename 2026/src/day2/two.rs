use std::{char, collections::HashMap, fs::read_to_string};

static COLORS: [char; 6] = ['r', 'o', 'y', 'g', 'b', 'v'];

fn main() {
    let file = read_to_string("./input/day2.txt").unwrap();
    let mut color_store = HashMap::<char, usize>::new();

    // Initialize the color store
    for c in file.trim_end().chars() {
        color_store.entry(c).and_modify(|e| *e += 1).or_insert(1);
    }

    let mut new_list: Vec<char> = vec![];

    // Go through each color in reverse, while starting at 'r'
    for color in std::iter::once(&'r').chain(COLORS.iter().rev()) {
        loop {
            match color_store.get_mut(&color) {
                Some(count) if *count > 0 => {
                    *count -= 1;
                    new_list.push(*color);
                }
                _ => break,
            }
        }
    }

    // this is just the thing from part 1, but we start at 1 because of starting at r
    let mut index: usize = 1;
    let mut distance: usize = 0;

    for char in new_list {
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
