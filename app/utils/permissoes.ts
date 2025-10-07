export const permissions = [
  // Cliente - 0
  {
    createClient: false,     // não pode criar clientes
    createAccount: false,    // não pode criar conta corrente
    transferMoney: true,     // pode transferir via Pix
    checkBalance: true,      // pode verificar saldo
    generateStatement: true, // pode gerar extrato
    investMoney: true,       // pode aplicar financeiramente
  },
  // Funcionário - 1
  {
    createClient: true,      // pode cadastrar clientes
    createAccount: true,     // pode criar contas correntes
    transferMoney: true,     // pode realizar transferências administrativas
    checkBalance: true,      // pode ver saldos
    generateStatement: true, // pode gerar extratos
    investMoney: true,       // pode fazer aplicações em nome de clientes
  },
]
