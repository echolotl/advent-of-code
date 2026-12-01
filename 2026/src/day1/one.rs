use std::{cmp::Reverse, collections::HashMap, fs::File, io::Read};

fn main() {
    let mut file = File::open("./input/day1.txt").unwrap();
    let mut content: String = Default::default();
    file.read_to_string(&mut content).unwrap();

    let all_ids = content.trim().split("\n");

    let mut idmap = HashMap::<&str, usize>::new();

    for id in all_ids {
        idmap.entry(id).and_modify(|e| *e += 1).or_default();
    }

    let mut idvec = idmap.iter().collect::<Vec<_>>();

    idvec.sort_by_key(|v| Reverse(*v.1));

    let top_three: Vec<usize> = vec![
        idvec[0].0.parse::<usize>().unwrap(),
        idvec[1].0.parse::<usize>().unwrap(),
        idvec[2].0.parse::<usize>().unwrap(),
    ];

    println!("{}", top_three.iter().product::<usize>());
}
