class AbrigoAnimais {
  constructor() {
    this.animais = {
      'Rex': { tipo: 'cão', brinquedos: ['RATO', 'BOLA'] },
      'Mimi': { tipo: 'gato', brinquedos: ['BOLA', 'LASER'] },
      'Fofo': { tipo: 'gato', brinquedos: ['BOLA', 'RATO', 'LASER'] },
      'Zero': { tipo: 'gato', brinquedos: ['RATO', 'BOLA'] },
      'Bola': { tipo: 'cão', brinquedos: ['CAIXA', 'NOVELO'] },
      'Bebe': { tipo: 'cão', brinquedos: ['LASER', 'RATO', 'BOLA'] },
      'Loco': { tipo: 'jabuti', brinquedos: ['SKATE', 'RATO'] }
    };
    
    this.brinquedosValidos = ['RATO', 'BOLA', 'LASER', 'CAIXA', 'NOVELO', 'SKATE'];
    this.adocoes = {
      "pessoa 1": 0,
      "pessoa 2": 0
    };
    this.brinquedosGatos = {};
  }


  encontraPessoas(brinquedosPessoa1, brinquedosPessoa2, ordemAnimais) {
    const brinquedosP1 = brinquedosPessoa1.split(',');
    const brinquedosP2 = brinquedosPessoa2.split(',');
    const animaisOrdem = ordemAnimais.split(',');



    if (!this.validarBrinquedos(brinquedosP1) || !this.validarBrinquedos(brinquedosP2)) {
      return { erro: 'Brinquedo inválido' };
    }
    if (!this.validarAnimais(animaisOrdem)) {
      return { erro: 'Animal inválido' };
    }

    this.adocoes = {
      "pessoa 1": 0,
      "pessoa 2": 0
    };
    this.brinquedosGatos = {};
    
    const resultado = { lista: [] };
    const resultadoAnimais = animaisOrdem
      .map(animal => {
        return {
          nome: animal,
          destino: this.determinarDestino(animal, brinquedosP1, brinquedosP2, animaisOrdem)
        };
      })
      .sort((a, b) => a.nome.localeCompare(b.nome)); 
    resultado.lista = resultadoAnimais.map(animal => `${animal.nome} - ${animal.destino}`);
    return resultado;
  }
  validarBrinquedos(brinquedos) {
    const uniqueBrinquedos = new Set(brinquedos);
    return brinquedos.length === uniqueBrinquedos.size && 
           brinquedos.every(brinquedo => this.brinquedosValidos.includes(brinquedo));
  }
  validarAnimais(animais) {
    const uniqueAnimais = new Set(animais);
    return animais.length === uniqueAnimais.size && 
           animais.every(animal => this.animais[animal] !== undefined);
  }
  
  monitorarAdocoes(pessoa) {
    this.adocoes[pessoa]++;
  }
  contarAdocoesAtuais(pessoa) {
    return this.adocoes[pessoa];
  }



  registrarBrinquedosGato(nomeGato, brinquedos) {
    for (const brinquedo of brinquedos) {
      if (!this.brinquedosGatos[brinquedo]) {
        this.brinquedosGatos[brinquedo] = [];
      }
      this.brinquedosGatos[brinquedo].push(nomeGato);
    }
  }
  
  brinquedoJaUsadoPorGato(brinquedo, nomeGato) {
    return this.brinquedosGatos[brinquedo] && 
           this.brinquedosGatos[brinquedo].length > 0 &&
           !this.brinquedosGatos[brinquedo].includes(nomeGato);
  }
  temBrinquedosNaOrdem(brinquedosPessoa, brinquedosAnimal, animal, animaisOrdem) {
    if (animal === 'Loco' && animaisOrdem.length > 1) {
      return brinquedosAnimal.every(brinquedo => brinquedosPessoa.includes(brinquedo));
    }
    
    let posicaoAtual = 0;
    for (let brinquedoAnimal of brinquedosAnimal) {
      let encontrado = false;
      for (let i = posicaoAtual; i < brinquedosPessoa.length; i++) {
        if (brinquedosPessoa[i] === brinquedoAnimal) {
          posicaoAtual = i + 1;
          encontrado = true;
          break;
        }
      }
      if (!encontrado) {
        return false;
      }
    }
    return true;
  }
  determinarDestino(animalNome, brinquedosP1, brinquedosP2, animaisOrdem) {
    const animal = this.animais[animalNome];
    
    if (animal.tipo === 'gato') {
      for (const brinquedo of animal.brinquedos) {
        if (this.brinquedoJaUsadoPorGato(brinquedo, animalNome)) {
          return "abrigo";
        }
      }
    }
    const pessoa1PodeAdotar = this.temBrinquedosNaOrdem(brinquedosP1, animal.brinquedos, animalNome, animaisOrdem);
    const pessoa2PodeAdotar = this.temBrinquedosNaOrdem(brinquedosP2, animal.brinquedos, animalNome, animaisOrdem);
    const adocoesPessoa1 = this.contarAdocoesAtuais("pessoa 1");
    const adocoesPessoa2 = this.contarAdocoesAtuais("pessoa 2");
    
    if (pessoa1PodeAdotar && pessoa2PodeAdotar) {
      return "abrigo";
    }
    if (pessoa1PodeAdotar && adocoesPessoa1 < 3) {
      if (animal.tipo === 'gato') {
        this.registrarBrinquedosGato(animalNome, animal.brinquedos);
      }
      this.monitorarAdocoes("pessoa 1");
      return "pessoa 1";
    }
    if (pessoa2PodeAdotar && adocoesPessoa2 < 3) {
      if (animal.tipo === 'gato') {
        this.registrarBrinquedosGato(animalNome, animal.brinquedos);
      }
      this.monitorarAdocoes("pessoa 2");
      return "pessoa 2";
    }
    return "abrigo";
  }
}
export { AbrigoAnimais as AbrigoAnimais };
