import { AbrigoAnimais } from "./abrigo-animais.js";

describe('AbrigoAnimais', () => {

  // Testes de validacao
  test('deveRejeitarAnimalInvalido', () => {
    const result = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(result.erro).toBe('Animal inválido');
    expect(result.lista).toBeFalsy();
  });

  test('deveRejeitarAnimalDuplicado', () => {
    const result = new AbrigoAnimais().encontraPessoas('RATO,BOLA', 'BOLA,RATO', 'Rex,Rex');
    expect(result.erro).toBe('Animal inválido');
    expect(result.lista).toBeFalsy();
  });

  test('deveRejeitarBrinquedoInvalido', () => {
    const result = new AbrigoAnimais().encontraPessoas('CARRO,BOLA', 'RATO,BOLA', 'Rex');
    expect(result.erro).toBe('Brinquedo inválido');
    expect(result.lista).toBeFalsy();
  });

  test('deveRejeitarBrinquedoDuplicado', () => {
    const result = new AbrigoAnimais().encontraPessoas('RATO,RATO,BOLA', 'BOLA,LASER', 'Rex');
    expect(result.erro).toBe('Brinquedo inválido');
    expect(result.lista).toBeFalsy();
  });

  // Testes de adocao
  test('deveEncontrarPessoaParaUmAnimal', () => {
    const result = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
    expect(result.lista[0]).toBe('Fofo - abrigo');
    expect(result.lista[1]).toBe('Rex - pessoa 1');
    expect(result.lista.length).toBe(2);
    expect(result.erro).toBeFalsy();
  });

  test('deveEncontrarPessoaComBrinquedosIntercalados', () => {
    const result = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER',
      'Mimi,Fofo,Rex,Bola'
    );
    expect(result.lista[0]).toBe('Bola - abrigo');
    expect(result.lista[1]).toBe('Fofo - pessoa 2');
    expect(result.lista[2]).toBe('Mimi - abrigo');
    expect(result.lista[3]).toBe('Rex - abrigo');
    expect(result.lista.length).toBe(4);
    expect(result.erro).toBeFalsy();
  });

  test('seAmbasAsPessoasPodemAnimalVaiParaAbrigo', () => {
    const result = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,BOLA', 'Rex'
    );
    expect(result.lista[0]).toBe('Rex - abrigo');
    expect(result.lista.length).toBe(1);
    expect(result.erro).toBeFalsy();
  });

  // Testes de limite
  test('pessoaNaoPodeAdotarMaisQueTresAnimais', () => {
    const result = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,CAIXA,NOVELO,SKATE',
      'RATO',
      'Rex,Zero,Bebe,Bola,Fofo,Mimi'
    );
    const adoptedPerson1 = result.lista.filter(l => l.endsWith("pessoa 1"));
    expect(adoptedPerson1.length).toBe(3);
  });

  // Testes do loco
  test('locoPodeSerAdotadoSemOrdem', () => {
    const result = new AbrigoAnimais().encontraPessoas(
      'RATO,SKATE', 'CAIXA', 'Loco'
    );
    expect(result.lista[0]).toBe('Loco - pessoa 1');
    expect(result.erro).toBeFalsy();
  });

test('gatos podem ir para pessoas diferentes usando os mesmos brinquedos', () => {
  const result = new AbrigoAnimais().encontraPessoas(
    'BOLA,LASER,RATO',
    'BOLA,LASER,RATO',
    'Mimi,Fofo'
  );
  // Ambos têm os brinquedos -> empate -> abrigo
  expect(result.lista).toContain('Mimi - abrigo');
  expect(result.lista).toContain('Fofo - abrigo');
});

test('se ambos querem o mesmo gato mas um ja usou brinquedos para outro gato, vai para abrigo', () => {
  const result = new AbrigoAnimais().encontraPessoas(
    'BOLA,LASER,RATO',
    'BOLA,LASER,RATO',
    'Mimi,Fofo,Zero'
  );
  // Todos vão pro abrigo porque sempre dá empate
  expect(result.lista).toContain('Mimi - abrigo');
  expect(result.lista).toContain('Fofo - abrigo');
  expect(result.lista).toContain('Zero - abrigo');
});


});
