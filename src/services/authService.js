const userRepository = require('../repositories/userRepository');
const { validarSenha } = require('../modules/passwordValidator');

async function registrar({ nome, email, dataNascimento, senha, confirmacaoSenha }) {
  if (!nome || !email || !dataNascimento || !senha || !confirmacaoSenha) {
    throw new Error('Todos os campos são obrigatórios.');
  }

  if (senha !== confirmacaoSenha) {
    throw new Error('A senha e a confirmação de senha não coincidem.');
  }

  const erroSenha = validarSenha(senha);
  if (erroSenha) {
    throw new Error(erroSenha);
  }

  const usuarioExistente = await userRepository.buscarPorEmail(email);
  if (usuarioExistente) {
    throw new Error('Este e-mail já está cadastrado.');
  }

  const novoUsuario = await userRepository.criarUsuario({ nome, email, dataNascimento, senha });
  return novoUsuario;
}

async function login({ email, senha }) {
  if (!email || !senha) {
    throw new Error('E-mail e senha são obrigatórios.');
  }

  const usuario = await userRepository.buscarPorEmail(email);
  if (!usuario) {
    throw new Error('E-mail ou senha inválidos.');
  }

  if (usuario.senha !== senha) {
    throw new Error('E-mail ou senha inválidos.');
  }

  return {
    nome: usuario.nome,
    email: usuario.email,
    dataNascimento: usuario.data_nascimento,
  };
}

async function resetarSenha({ id, novaSenha }) {
  if (!id || !novaSenha) {
    throw new Error('ID e nova senha são obrigatórios.');
  }

  const erroSenha = validarSenha(novaSenha);
  if (erroSenha) {
    throw new Error(erroSenha);
  }

  const usuario = await userRepository.buscarPorId(id);
  if (!usuario) {
    throw new Error('Usuário não encontrado.');
  }

  if (usuario.senha === novaSenha) {
    throw new Error('A nova senha não pode ser igual à senha atual.');
  }

  await userRepository.atualizarSenha(id, novaSenha);
  return { mensagem: 'Senha atualizada com sucesso.' };
}

module.exports = { registrar, login, resetarSenha };
