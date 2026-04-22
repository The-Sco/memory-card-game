export function randomUrlKeys(number) {
  const keys = new Set();
  while (keys.size < number) {
    const i = Math.floor(Math.random() * 826) + 1;
    keys.add(i);
  }
  const string = [...keys].join(",");
  return string;
}

export function shuffle(array) {
  let currentIndex = array.length;
  let c = [...array];

  // While there remain elements to shuffle...
  while (currentIndex != 0) {
    // Pick a remaining element...
    let randomIndex = Math.floor(Math.random() * currentIndex);
    currentIndex--;

    // And swap it with the current element.
    [c[currentIndex], c[randomIndex]] = [c[randomIndex], c[currentIndex]];
  }
  return c;
}
