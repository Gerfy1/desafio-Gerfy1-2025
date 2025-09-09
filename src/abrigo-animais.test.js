import { AbrigoAnimais } from "./abrigo-animais";

describe('abrig o de Animais', () => {

  test('deve rejeitar animal invalido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,RATO', 'RATO,BOLA', 'Lulu');
    expect(resultado.erro).toBe('Animal inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('deve rejeitar brinquedo invalido', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('CAIXA,PATINETE', 'RATO,BOLA', 'Rex');
    expect(resultado.erro).toBe('Brinquedo inválido');
    expect(resultado.lista).toBeFalsy();
  });

  test('dve encontrar pessoa para um animal', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA', 'RATO,NOVELO', 'Rex,Fofo');
      expect(resultado.lista[0]).toBe('Fofo - abrigo');
      expect(resultado.lista[1]).toBe('Rex - pessoa 1');
      expect(resultado.lista.length).toBe(2);
      expect(resultado.erro).toBeFalsy();
  });
  
  test('deve encontrar pessoa para um animal intercalando brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas('BOLA,LASER',
      'BOLA,NOVELO,RATO,LASER', 'Mimi,Fofo,Rex,Bola');

      expect(resultado.lista[0]).toBe('Bola - abrigo');
      expect(resultado.lista[1]).toBe('Fofo - pessoa 2');
      expect(resultado.lista[2]).toBe('Mimi - abrigo');
      expect(resultado.lista[3]).toBe('Rex - abrigo');
      expect(resultado.lista.length).toBe(4);
      expect(resultado.erro).toBeFalsy();
  });
  
  test('deve tratar caso especial do Looco que não se importa com a ordem dos brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'SKATE,RATO', 'RATO,NOVELO', 'Loco,Rex');
    
    const locoDestino = resultado.lista.find(item => item.startsWith('Loco'));
    expect(locoDestino).toBe('Loco - pessoa 1');
    expect(resultado.erro).toBeFalsy();
  });
  
  test('deve garantir que gatos nao dividam brinquedos', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'BOLA,LASER', 'NOVELO,RATO', 'Mimi,Zero');
    const mimiDestino = resultado.lista.find(item => item.startsWith('Mimi'));
    const zeroDestino = resultado.lista.find(item => item.startsWith('Zero'));
    expect(mimiDestino).toBe('Mimi - pessoa 1');
    expect(zeroDestino).toBe('Zero - abrigo');
    expect(resultado.erro).toBeFalsy();
  });
  
  test('deve verificar limite de três animais por pessoa', () => {
    const resultado = new AbrigoAnimais().encontraPessoas(
      'RATO,BOLA,LASER,CAIXA', 'NOVELO,CAIXA', 'Rex,Bebe,Bola,Mimi');
    const resultadoArray = resultado.lista;
    const adocoesPessoa1 = resultadoArray.filter(item => item.includes('pessoa 1')).length;
    const adocoesPessoa2 = resultadoArray.filter(item => item.includes('pessoa 2')).length;
    
    expect(adocoesPessoa1).toBeLessThanOrEqual(3);
    expect(adocoesPessoa2).toBeLessThanOrEqual(3);
    expect(resultado.erro).toBeFalsy();
  });
});
