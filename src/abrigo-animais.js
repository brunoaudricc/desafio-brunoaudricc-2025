class AbrigoAnimais {
  encontraPessoas(toysPerson1, toysPerson2, animalsOrder) {
    const animalsToys = {
      rex: ['RATO', 'BOLA'],
      mimi: ['BOLA', 'LASER'],
      fofo: ['BOLA', 'RATO', 'LASER'],
      zero: ['RATO', 'BOLA'],
      bola: ['CAIXA', 'NOVELO'],
      bebe: ['LASER', 'RATO', 'BOLA'],
      loco: ['SKATE', 'RATO']
    };

    const cats = ['mimi', 'fofo', 'zero'];

    // Atribuindo variaveis de controle
    const animals = animalsOrder.split(',').map(a => a.trim().toLowerCase());
    const person1 = toysPerson1.split(',').map(b => b.trim().toUpperCase());
    const person2 = toysPerson2.split(',').map(b => b.trim().toUpperCase());

    // Funcao de validacao duplicados
    const hasDuplicate = arr => new Set(arr).size !== arr.length;

    if (hasDuplicate(animals)) {
      return { erro: "Animal inválido" };
    }
    if (hasDuplicate(person1) || hasDuplicate(person2)) {
      return { erro: "Brinquedo inválido" };
    }

    // Validacao de animais
    for (let animal of animals) {
      if (!animalsToys[animal]) {
        return { erro: "Animal inválido" };
      }
    }

    // Validacao de brinquedos
    const validToys = new Set(Object.values(animalsToys).flat());
    for (let t of [...person1, ...person2]) {
      if (!validToys.has(t)) {
        return { erro: "Brinquedo inválido" };
      }
    }

    // Funcao de aptidao dos adotadores
    const containsInOrder = (list, sequence) => {
      let i = 0;
      for (let item of list) {
        if (item === sequence[i]) i++;
        if (i === sequence.length) return true;
      }
      return i === sequence.length;
    };

    let adoptedPerson1 = 0;
    let adoptedPerson2 = 0;
    let usedToysPerson1 = new Set();
    let usedToysPerson2 = new Set();
    let result = [];

    for (let animal of animals) {
      const favorites = animalsToys[animal];
      let p1ok, p2ok;

      if (animal === "loco") {
        p1ok = favorites.every(f => person1.includes(f));
        p2ok = favorites.every(f => person2.includes(f));
      } else {
        p1ok = containsInOrder(person1, favorites);
        p2ok = containsInOrder(person2, favorites);
      }

      // Se for gato, checar se brinquedos já foram usados por outro gato
      if (cats.includes(animal)) {
        if (p1ok && favorites.some(f => usedToysPerson1.has(f))) {
          p1ok = false;
        }
        if (p2ok && favorites.some(f => usedToysPerson2.has(f))) {
          p2ok = false;
        }
      }

      let destiny = "abrigo";

      if (p1ok && !p2ok && adoptedPerson1 < 3) {
        destiny = "pessoa 1";
        adoptedPerson1++;
        if (cats.includes(animal)) {
          favorites.forEach(f => usedToysPerson1.add(f));
        }
      } else if (!p1ok && p2ok && adoptedPerson2 < 3) {
        destiny = "pessoa 2";
        adoptedPerson2++;
        if (cats.includes(animal)) {
          favorites.forEach(f => usedToysPerson2.add(f));
        }
      } else if (p1ok && p2ok) {
        destiny = "abrigo";
      }

      result.push(`${animal[0].toUpperCase() + animal.slice(1)} - ${destiny}`);
    }

    result.sort();
    return { lista: result };
  }
}

export { AbrigoAnimais as AbrigoAnimais };
