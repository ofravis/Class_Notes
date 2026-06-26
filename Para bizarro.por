programa {
  funcao inicio() {
    inteiro i
    real Notas[4], media = 0, Soma = 0
            para (i = 0; i < 4; i++){
          escreva ("Informe a Nota 0", i + 1 ,": \n")
            leia(Notas[i])
            }
          escreva("\n")
          escreva("As notas do aluno são: ", Notas, " \n")
          escreva("\n")
        Soma = Soma + Notas[i]
        

    para (inteiro i = 1; i<51; i++){  
    escreva ("Informe a Nota 0", i ,": \n")
            leia(Notas[i - 1])
            Soma = Soma + Notas[i]
}


        media = Soma/4

        escreva("A Média é: ", media,"\n")

          se (media=>7){
            escreva ("Aluno aprovado!")
        }
          senao se (media<4){
            escreva ("Aluno reprovado")
        }
          senao{
            escreva ("Aluno em Recuperação")
        }
  }
}
