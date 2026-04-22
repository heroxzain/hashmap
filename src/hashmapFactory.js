function hash(key, seed = 16) {
  let hashCode = 0;

  const primeNumber = 31;
  for (let i = 0; i < key.length; i++) {
    hashCode = primeNumber * hashCode + key.charCodeAt(i);
    hashCode = hashCode % seed;
  }

  return hashCode % seed;
}

function HashMap() {
    let loadFactor = 0.75;
    let capacity = 16;

    
}

export default HashMap;
