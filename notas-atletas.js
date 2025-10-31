/**
 *  Primeiro projeto de certificação do curso DEVstart 
 * @autor Gabriel Da Silva Alecrim 
 */

/**Função que receber uma matriz de objetos com os nomes dos atletas e suas notas */
function AnaliseDosAtletas(atletas){
        let dadosAtletas=atletas;/**variável que recebera a matriz de objetos(atletas) com os nomes e notas dos atletas */
        let notasAtletas=[];/** variável que recebera as notas dos atletas */
        let resultadoDosAtletas=[]/**variável que retornara os nomes dos atletas, suas notas, é a média deles */
        let medias = [];/**variável usada para guarda as medias de cada atleta */

        /** usando o for para atribui as notas de cada atleta no arry 'notasAtletas', já filtrando a maior e menor nota de cada atleta */
        for(let i=0;i<dadosAtletas.length;i++){

            notasAtletas[i]=dadosAtletas[i].notas.sort(function(a,b){ return b-a}).slice(1,4);
                
        }
        /** usando o for para calcular a média de cada atleta e atribuindo ao arry 'media' ,e passa um objeto contendo três tipo de informações para dentro do arry 'resultadosDosAtletas' */
        for(let x = 0;x<notasAtletas.length;x++){
            let soma=0;/** variável que receber a soma das notas */
            notasAtletas[x].forEach(nota=>{ soma+=nota;
            })
            medias[x]=soma/notasAtletas[x].length;
            resultadoDosAtletas[x]= {
                atletas:dadosAtletas[x].nome,
                notas:dadosAtletas[x].notas,
                media:medias[x]
            }
        }
        /**retorn o arry de objetos resultadoDosAtletas */
        return  resultadoDosAtletas;
    }

/** matriz de objeto com os nomes e notas dos atletas*/
let atletas = [
 {
   nome: "Cesar Abascal",
   notas: [10, 9.34, 8.42, 10, 7.88]
 },
 {
   nome: "Fernando Puntel",
   notas:  [8, 10, 10, 7, 9.33]
 },
 {
   nome: "Daiane Jelinsky",
   notas: [7, 10, 9.5, 9.5, 8]
 },
 {
   nome: "Bruno Castro",
   notas: [10, 10, 10, 9, 9.5]
 }
];
/**mostra no console o retorno da função 'AnaliseDosAltetas'*/
console.log(AnaliseDosAtletas(atletas));
