programa {
  funcao inicio() {
  inteiro opcao, ano, idade, comando
  cadeia nome, cpf

  escreva ("====== MENU ======\n")
  escreva ("1 - Novo cadastro\n")
  escreva ("2 - Buscar \n")
  escreva ("3 - Relatório \n")
  escreva ("0 - Sair \n")
  escreva ("Opção: ")
  leia (opcao)

  escolha (opcao)
  {
      caso 1:
        escreva("Abrindo Cadastro...\n")
        escreva("\n")
                  escreva("Insira seu nome: \n")
                  leia (nome)
                  escreva("Em que ano você nasceu?: \n")
                  leia (ano)
                  escreva("Qual o seu CPF?: \n")
                  leia (cpf)
                  escreva("\n")
                  escreva("Aguarde...\n")
                  escreva("Bem-vindo", nome,"! Você tem ", (2026 - ano)," Anos, Sob o CPF: ", cpf, "\n")
                  escreva("Cadastro Finalizado!")
        pare
        
      caso 2:
        escreva("Buscando...\n")
              escreva("Qual Opção você deseja encontrar? \n")
                  escreva ("====== OPÇÕES ======\n")
                  escreva ("1 - Configurações \n")
                  escreva ("2 - Resolução \n")
                  escreva ("3 - Help \n")
                  escreva ("0 - Sair \n")
                  leia (comando)

                      caso 1: 
                        escreva("Opçao 01 Selecionada: Taar")
                      pare

                      caso 2:
                        escreva("Opçao 02 Selecionada: '-'")
                      pare   
                                        
                      caso 3: 
                        escreva("Opçao 03 Selecionada: HEEEEELP HEL' ME")
                      pare

                      caso 0:
                        escreva("Opçao 00 Selecionada: tchau!")
                      pare

        pare
      caso 3:
        escreva("Gerando relatório... \n")
        pare
      caso 0:
        escreva("Até logo!\n")
        pare
  }




  //
  }
}
