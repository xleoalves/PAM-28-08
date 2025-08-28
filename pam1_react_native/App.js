import { StatusBar } from 'expo-status-bar';
import { StyleSheet, Text, View, Image, ImageBackground } from 'react-native';


export default function App() {
  return (
    <View style={styles.container}>
     
      <Text>LEONARDO ALVES SILVA</Text>
      <br></br>
      <p></p>
      <Text>Dados Pessoais</Text>
      <View style={styles.tarefas}>
           <Text style={styles.text}>
                - Endereço: Rua Alvaro da Costa, 251. 08461-420
          </Text>
          <Text style={styles.text}>
            - Telefone: (11) 9 3427-8063
          </Text>
          <Text style={styles.text}>
            -Email: leozinhodomilgrau@gmail.com
          </Text>
          <Text style={styles.text}> 
            - www.cavalo.com.br
          </Text>
          
      </View>
      <p></p>
      <Text>Experiencias Profissional</Text>
      <View  style={styles.tarefas}>
           
           <Text style={styles.text}>
             - Sema Academia LTDA (2025-2026) Recepcionista
          </Text>
           <Text style={styles.text}>
             - Frelancer de Designer Gráfico (Atual) 
          </Text>
      </View>
      <p></p>
      <Text>Formação acadêmica</Text>
      <View   style={styles.tarefas}>
           <Text style={styles.text}>
                - Ensino fundamental: Colégio Arruda Persset (concluido)
            </Text>
            <Text style={styles.text}>
                - Ensino Médio Técnico: Etec de Cidade Tiradentes (cursando) Desenvovimento de Sistemas
            </Text>
          
      </View>
      <p></p>
      <Text>Habilidade e competência</Text>
      <View   style={styles.tarefas}>
           <Text style={styles.text}>
               - Domínio em Software de edição;
            </Text>
            <Text style={styles.text}>
               - Criatividade em projetos visuais;
            </Text>
            <Text style={styles.text}>
               - Escuta ativa para os relatos do cliente;
            </Text>
            <Text style={styles.text}>
               - Bom gerenciamento de tempo para cumprir prazos.
            </Text>
            
           
      </View>
      <p></p>
      <Text>Resumo</Text>
      <View   style={styles.tarefas}>
           <Text style={styles.text}>
               Busco uma oportunidade como Jovem Aprendiz, onde eu possa desenvolver minhas habilidades
               profissionais e adquirir experiência prática no mercado de trabalho. Tenho facilidade para aprender, sou
               proativo, organizado e gosto de trabalhar em equipe.
               Sou estudante de Desenvolvimento de Sistemas, com experiência em design gráfico e interesse em atuar
               em diferentes áreas. Possuo boa comunicação, atenção aos detalhes e organização. Tenho facilidade com
               tecnologia, trabalho bem em equipe e sou adaptável a novos desafios. Busco uma oportunidade para
               aplicar e expandir meus conhecimentos, contribuindo com a empresa de maneira eficiente e responsável.

            </Text>
      </View>  
    </View>

    
  );
}

const styles = StyleSheet.create({

  container: {
    display: 'flex',
    backgroundColor: '#fff',
    alignItems: 'center',
    justifyContent: 'center',
    width: '100%',
    height: '100%',
   
  },  
  fundo:{
    height: '100%',
    width: '100%', 
    display: 'flex',
    justifyContent: 'center',
    position: 'absolute'
  },
  tinyLogo: {
    width: 50,
    height: 50,
    borderRadius: '25%',
    shadowColor:  '60px -16px teal;'
  },
  tarefas:{
    display: 'flex',
    flexDirection: 'row',
    justifyContent: 'space-around',
    alignItems: 'center',
    width: '60%',
    gap: '20px', 
    marginTop: '30px',
    border: 'solid black 1px',
    padding: '10px',
    paddingLeft: '30px',
    paddingRight: '30px',
    borderRadius: '50px'
  }, 
  text:{
     width: '50%',
     fontSize: '10px',
     textAlign: 'justify'
  }
});
