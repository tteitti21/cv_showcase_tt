import { observable, action, makeObservable } from 'mobx';

interface answer {
  answerId: Number; // unique, used to identify the answer
  text: string; // text displayed in the answering area
}

interface question {
  questionId: Number; // identifier
  question: string; // question displayed in the answering area
  answers: answer[]; // list of possible answers
  userAnswer: Number | null; // id of the user selected answer
  correctAnswer: Number; // id of the correct answer
}

interface quiz {
  quizId: Number; // identifier - !id of 10 is reserved for random quiz!
  topic: string; // topic shown in quiz main screen selection
  previousScore: Number | null; // previous score, null if not answered
  questions: question[]; // list of questions
}

class QuizStore {
  constructor() {
    makeObservable(this, {
      quizzes: observable,
      setQuizAnswers: action,
    });
  }

  quizzes: quiz[] = [
    {
      quizId: 1,
      topic: 'Henkinen hyvinvointi',
      previousScore: null,
      questions: [
        {
          questionId: 1,
          question: 'Mitä on henkinen hyvinvointi?',
          answers: [
            {
              answerId: 1,
              text: 'Olen kosketuksissa henkimaailman asioihin',
            },
            {
              answerId: 2,
              text: 'On voimavaroja olla osallisena ja jaksaa arjen kuormitusta',
            },
            {
              answerId: 3,
              text: 'Ei ole mitään diagnoosia tai mielenterveyden ongelmaa',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 2,
          question: 'Tutkimusten mukaan ihminen voi parhaiten kun',
          answers: [
            {
              answerId: 1,
              text: 'Hänellä on paljon rahaa eikä hän häpeile käyttää sitä',
            },
            {
              answerId: 2,
              text: 'Hänellä on paljon valtaa eikä hän häpeile käyttää sitä',
            },
            {
              answerId: 3,
              text: 'Hän pääsee käyttämään osaamistaan mielenkiinnon kohteidensa parissa',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 3,
          question:
            'Mitä aktiivinen ja vapaaehtoinen osallistuminen kulttuuritoimintaan vahvistaa?',
          answers: [
            {
              answerId: 1,
              text: 'Hampaita ja luustoa',
            },
            {
              answerId: 2,
              text: 'Luottamusta itseen ja elämään',
            },
            {
              answerId: 3,
              text: 'Luottamusta hallitukseen ja terveydenhuoltoon  ',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 4,
          question:
            'Mitä terveysvaikutuksia metsässä oleskelulla EI OLE todettu olevan?',
          answers: [
            {
              answerId: 1,
              text: 'Metsä laskee sydämen sykettä ja verenpainetta',
            },
            {
              answerId: 2,
              text: 'Metsä rauhoittaa ja nopeuttaa stressistä palautumista',
            },
            {
              answerId: 3,
              text: 'Metsä poistaa lihasjännityksen ja ennaltaehkäisee migreeniä',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 5,
          question: 'Mikä seuraavista väittämistä EI PIDÄ paikkaansa?',
          answers: [
            {
              answerId: 1,
              text: 'Itkeminen on terveellistä, koska se hoitaa silmiä',
            },
            {
              answerId: 2,
              text: 'Itkeminen on terveellistä, koska se lieventää stressiä',
            },
            {
              answerId: 3,
              text: 'Itkeminen ei ole terveellistä, se tuhoaa aivosoluja',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 6,
          question: 'Mitä tunteiden säätelyllä tarkoitetaan?',
          answers: [
            {
              answerId: 1,
              text: 'Sitä, että pystyy hillitsemään esimerkiksi vihanpurkauksia niin, etteivät ne satuta toista.',
            },
            {
              answerId: 2,
              text: 'Sitä, että ei tunne mitään.',
            },
            {
              answerId: 3,
              text: 'Sitä, että vaihtelee tunteita nopeasti. Iloinen-vihainen-iloinen-vihainen...',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 7,
          question: 'Mikä seuraavista EI tue omaa mielenterveyttä?',
          answers: [
            {
              answerId: 1,
              text: 'Itsensä hyväksyminen ja itsensä kanssa toimeen tuleminen',
            },
            {
              answerId: 2,
              text: 'Itsensä arvostaminen',
            },
            {
              answerId: 3,
              text: 'Itsensä vertaileminen muihin',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 8,
          question: 'Hyvää itsetuntoa voi parhaiten rakentaa',
          answers: [
            {
              answerId: 1,
              text: 'Olemalla kuvittelematta itsestä liikoja',
            },
            {
              answerId: 2,
              text: 'Etsimällä itsestään heikkouksia',
            },
            {
              answerId: 3,
              text: 'Suhtautumalla myönteisesti omiin mahdollisuuksiinsa elämässä',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
      ],
    },
    {
      quizId: 2,
      topic: 'Suoriutuminen',
      previousScore: null,
      questions: [
        {
          questionId: 1,
          question: 'Arjessa suoritumisella tarkoitetaan',
          answers: [
            {
              answerId: 1,
              text: 'Kykyä juosta tasaisella nopeudella mahdollisimman pitkän ajan',
            },
            {
              answerId: 2,
              text: 'Kykyä asua itsenäisesti omassa kodissa, osallistua ja harrastaa itselle tärkeitä asioita',
            },
            {
              answerId: 3,
              text: 'Tehdä tuottavaa työtä 6-8 tuntia joka arkipäivä',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 2,
          question:
            'Ihmisen kokemaa psyykkistä kuormittavuutta voidaan vähentää',
          answers: [
            {
              answerId: 1,
              text: 'Lisäämällä fyysistä rasistusta, jolloin se nousee vallitsevaksi tunteeksi',
            },
            {
              answerId: 2,
              text: 'Nauttimalla säännöllisesti alkoholia',
            },
            {
              answerId: 3,
              text: 'Rajaamalla työ- ja vapaa-aika selkeästi',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 3,
          question: 'Arjen kuormittavuutta voi helpottaa',
          answers: [
            {
              answerId: 1,
              text: 'Tekemällä mahdollisimman monia asioita samaan aikaan',
            },
            {
              answerId: 2,
              text: 'Olla tekemättä mitään',
            },
            {
              answerId: 3,
              text: 'Suunnittelemalla illalla seuraavan päivän tehtävät asiat',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 4,
          question:
            'Terveytensä hyväksi aikuisen tulisi liikkua viikossa yhteensä',
          answers: [
            {
              answerId: 1,
              text: 'Ainakin 2h 30 min reipasta liikkumista tai 1h 15 min rasittavaa liikkumista',
            },
            {
              answerId: 2,
              text: 'Ainakin 3h 15 min reipasta liikkumista tai 1h 45 min rasittavaa liikkumista',
            },
            {
              answerId: 3,
              text: 'Ainakin 3h 45 min reipasta liikkumista tai 2h 15 min rasittavaa liikkumista',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 5,
          question: 'Ihmisen toimintakyvyn arvioinnin voi luotettavasti tehdä',
          answers: [
            {
              answerId: 1,
              text: 'Iltalehtien verkkosivuilla olevilla testeillä',
            },
            {
              answerId: 2,
              text: 'Vain sosiaali- ja terveysalan ammattilaiset',
            },
            {
              answerId: 3,
              text: 'Katsomalla miten muut ihmiset toimivat ja jaksavat ja vertaamalla sitä itseensä',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 6,
          question:
            'Mikä seuraavista ei ole hyödyllistä oman pärjäämisen kannalta?',
          answers: [
            {
              answerId: 1,
              text: 'Oman elämän suunnittelu',
            },
            {
              answerId: 2,
              text: 'Luotettavien havaintojen tekeminen omasta tilanteesta',
            },
            {
              answerId: 3,
              text: 'Antaa ystäväpiirin tehdä kaikki vaikeat ratkaisut puolestasi',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 7,
          question:
            'Mitä tarkoittaa, kun ihmisellä on riittävästi voimavaroja?',
          answers: [
            {
              answerId: 1,
              text: 'Penkistä nousee tuplasti oma paino',
            },
            {
              answerId: 2,
              text: 'Pystyy juhlimaan koko viikonlopun putkeen',
            },
            {
              answerId: 3,
              text: 'Pystyy kohtaamaan elämän tuomat haasteet ja etsimään niihin ratkaisuja',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 8,
          question: 'Kun elämä uuvuttaa ja tuntuu raskaalta, on tärkeää',
          answers: [
            {
              answerId: 1,
              text: 'Muistaa piiskata itseäsi päivittäin yhä uusiin suorituksiin',
            },
            {
              answerId: 2,
              text: 'Viettää seuraava viikko sohvalla makaillen',
            },
            {
              answerId: 3,
              text: 'Hiljentyä miettimään, mikä elämässäsi on merkityksellistä ja tuottaa sinulle iloa',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
      ],
    },
    {
      quizId: 3,
      topic: 'Talous ja palvelut',
      previousScore: null,
      questions: [
        {
          questionId: 1,
          question: 'Taloutesi on tasapainossa kun',
          answers: [
            {
              answerId: 1,
              text: 'Saat kaikki rahasi käytettyä ennen seuraavaa palkkapäivää',
            },
            {
              answerId: 2,
              text: 'Rahasi riittävät pakollisten menojen jälkeen myös elämiseen',
            },
            {
              answerId: 3,
              text: 'Velkojen korkokulut saa hoidettua',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 2,
          question: 'Miten maksuhäiriömerkintä voi vaikuttaa elämääsi?',
          answers: [
            {
              answerId: 1,
              text: 'Vuokra-asunnon saaminen voi vaikeutua',
            },
            {
              answerId: 2,
              text: 'Terveellisen ruoan hankinta vaikeutuu',
            },
            {
              answerId: 3,
              text: 'Ei mitenkään, jos en kerro siitä kenellekään',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 3,
          question:
            'Jos huomaat, että sinulla ei ole rahaa maksaa laskujasi, niin silloin kannattaa',
          answers: [
            {
              answerId: 1,
              text: 'Yrittää olla ajattelematta koko asiaa',
            },
            {
              answerId: 2,
              text: 'Ottaa riittävästi pikavippejä',
            },
            {
              answerId: 3,
              text: 'Ottaa hyvissä ajoin yhteyttä maksun saajaan',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 4,
          question:
            'Asumisen jälkeen ruoka on usein suurin menoerä kuukaudessa. Mikä summa riittää terveelliseen ja monipuoliseen ruokaan 30-vuotiaalla yksin asujalla kuukaudessa?',
          answers: [
            {
              answerId: 1,
              text: '176–201 euroa',
            },
            {
              answerId: 2,
              text: '270–305 euroa',
            },
            {
              answerId: 3,
              text: '321-355 euroa ',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 5,
          question: 'Mikä on Penno.fi -sovellus',
          answers: [
            {
              answerId: 1,
              text: 'Maksuton verkkosovellus oman talouden hallinnan edistämiseen',
            },
            {
              answerId: 2,
              text: 'Palvelu, jossa voit edelleen vaihtaa vanhat markat ja pennit euroiksi ja senteiksi',
            },
            {
              answerId: 3,
              text: 'Pikavippipalvelu säännölliseen rahan lainaamiseen',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 6,
          question:
            'Mitkä seuraavista tahoista antavat apua ja tukea talousasioissa',
          answers: [
            {
              answerId: 1,
              text: 'Kasinot, pelihallit ja uhkapelisivustot',
            },
            {
              answerId: 2,
              text: 'Hyvinvointialueen sosiaalipalvelut, Kela, Takuusäätiö',
            },
            {
              answerId: 3,
              text: 'Kauppojen pelikoneilla toimivat eläkeläiset',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 7,
          question: 'Mikä on tärkeintä rahan säästämisen onnistumisessa?',
          answers: [
            {
              answerId: 1,
              text: 'Hyvä tuuri Veikkauksen peleissä',
            },
            {
              answerId: 2,
              text: 'Se, että laittaa sivuun suunnittelemansa summan joka kuukausi',
            },
            {
              answerId: 3,
              text: 'Oman lähipiirin rahallinen tuki',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 8,
          question:
            'Jos sinulla on taipumusta ottaa luottoa elinkustannuksiin, kannattaa',
          answers: [
            {
              answerId: 1,
              text: 'Hommata useita luottokortteja',
            },
            {
              answerId: 2,
              text: 'Harkita omaluottokiellon ottamista',
            },
            {
              answerId: 3,
              text: 'Etsiä rikkaita kavereita',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
      ],
    },
    {
      quizId: 4,
      topic: 'Fyysinen hyvinvointi',
      previousScore: null,
      questions: [
        {
          questionId: 1,
          question:
            'Suola lisää ruoan makua, mutta samalla se on myös haitallista verisuonillemme. Miten suolaa voisi korvata ruoanlaitossa? ',
          answers: [
            {
              answerId: 1,
              text: 'Käyttämällä soijakastiketta tai liemikuutioita',
            },
            {
              answerId: 2,
              text: 'Suolattomilla mausteilla, yrteillä ja happamilla aineksilla',
            },
            {
              answerId: 3,
              text: 'Vuori-, ruusu- tai sormisuolalla',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 2,
          question:
            'Kun ajattelet terveyttäsi, mihin tulee kiinnittää huomioita jogurtteja, rahkoja tai viilejä ostettaessa?',
          answers: [
            {
              answerId: 1,
              text: 'Lisäaineiden laatuun ja määrään',
            },
            {
              answerId: 2,
              text: 'Kotimaisuuteen',
            },
            {
              answerId: 3,
              text: 'Sokerin määrään',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 3,
          question: 'Mikä seuraavista EI kuulu hyvän unen resepteihin?',
          answers: [
            {
              answerId: 1,
              text: 'Nukkumista varten rauhoitettu paikka',
            },
            {
              answerId: 2,
              text: 'Kehon painolle sopiva patja',
            },
            {
              answerId: 3,
              text: 'TV:n tai internetin katselu sängyssä',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 4,
          question: 'Miksi painoaan pudottavan kannattaa syödä säännöllisesti?',
          answers: [
            {
              answerId: 1,
              text: 'Ettei unohda, että on laihdutuskuurilla',
            },
            {
              answerId: 2,
              text: 'Koska usein syömällä jaksaa syödä enemmän',
            },
            {
              answerId: 3,
              text: 'Ettei nälkä yltyisi ja ruokahalua olisi helpompi hallita',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 5,
          question: 'Kun liikut suositusten mukaisesti',
          answers: [
            {
              answerId: 1,
              text: 'Voit katsoa televisiota monta tuntia ihan huoletta',
            },
            {
              answerId: 2,
              text: 'Voit käyttää kaiken muun ajan istumiseen ja makoiluun',
            },
            {
              answerId: 3,
              text: 'Mielesi ja kehosi voivat paremmin sekä nukut paremmin',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 6,
          question: 'Kuka voi diagnosoida masennuksen?',
          answers: [
            {
              answerId: 1,
              text: 'Kelan virkailija',
            },
            {
              answerId: 2,
              text: 'Lääkäri',
            },
            {
              answerId: 3,
              text: 'Oikein hyvä ja pitkäaikainen ystävä',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 7,
          question:
            'Kuinka kauan masennusoireita tulee esiintyä yhtäjaksoisesti, jotta masennus voidaan todeta?',
          answers: [
            {
              answerId: 1,
              text: '2 viikkoa',
            },
            {
              answerId: 2,
              text: 'Kuukauden',
            },
            {
              answerId: 3,
              text: '3 kuukautta',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 8,
          question: 'Mikä seuraavista vastaa yhtä alkoholiannosta?',
          answers: [
            {
              answerId: 1,
              text: '2 cl kirkasta viinaa',
            },
            {
              answerId: 2,
              text: '12 cl viiniä',
            },
            {
              answerId: 3,
              text: '0,5 l tuoppi olutta',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
      ],
    },
    {
      quizId: 5,
      topic: 'Arjenhallinta',
      previousScore: null,
      questions: [
        {
          questionId: 1,
          question: 'Arjesta nauttii parhaiten kun',
          answers: [
            {
              answerId: 1,
              text: 'Nukkuu tarpeeksi, ulkoilee, harrastaa ja syö terveellisesti',
            },
            {
              answerId: 2,
              text: 'Keskittyy miettimään tulevaa viikonloppua tai lomaa',
            },
            {
              answerId: 3,
              text: 'Suorittaa aina vähän enemmän kuin mitä olisi tarpeen',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 2,
          question:
            'Arjen tehtävien listaaminen voi olla järkevää, koska silloin',
          answers: [
            {
              answerId: 1,
              text: 'Tiedän, mitä tulee tehdä ja mitä on jo tehty',
            },
            {
              answerId: 2,
              text: 'Minun on helpompi delegoida tehtäviä muille',
            },
            {
              answerId: 3,
              text: 'Listan voi hävittää ja silloin asiat eivät enää kuulu minulle',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 3,
          question: 'Puhelimen tai tietokoneen runsas käyttäminen',
          answers: [
            {
              answerId: 1,
              text: 'Auttaa nukkumaan paremmin',
            },
            {
              answerId: 2,
              text: 'Voi jumittaa niskaa',
            },
            {
              answerId: 3,
              text: 'Parantaa oppimista',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 4,
          question: 'Rutiinit ovat hyvästä, koska',
          answers: [
            {
              answerId: 1,
              text: 'Silloin elämässä ei voi tulla yllätyksiä',
            },
            {
              answerId: 2,
              text: 'Ne helpottavat arkea',
            },
            {
              answerId: 3,
              text: 'Kaverini tietävät, mistä minut aina tavoittaa',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 5,
          question: 'Voit helpottaa nukahtamista illalla',
          answers: [
            {
              answerId: 1,
              text: 'Väsyttämällä itsesi tanssimalla rock-musiikin tahtiin juuri ennen sänkyyn menoa',
            },
            {
              answerId: 2,
              text: 'Huolehtimalla säännöllisestä unirytmistä',
            },
            {
              answerId: 3,
              text: 'Käymällä vähintään 5 min kuumassa suihkussa illalla',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 6,
          question:
            'Mikä seuraavista auttaa, kun kokee tehtävien aloittamisen vaikeutta?',
          answers: [
            {
              answerId: 1,
              text: 'Rakentaa itselle kovat suorituspaineet',
            },
            {
              answerId: 2,
              text: 'Lähtee liikkeelle mahdollisimman pienestä ja helposta osasta',
            },
            {
              answerId: 3,
              text: 'Varaa viikkokausia tehtävän suunnittelemiseen',
            },
          ],
          userAnswer: null,
          correctAnswer: 2,
        },
        {
          questionId: 7,
          question: 'Keskittyminen vaativiin tehtäviin onnistuu parhaiten',
          answers: [
            {
              answerId: 1,
              text: 'Rennolla otteella musiikin kuuntelun ohessa',
            },
            {
              answerId: 2,
              text: 'Hoitamalla monta asiaa yhtä aikaa ajan säästämiseksi',
            },
            {
              answerId: 3,
              text: 'Valitsemalla tekemiseen hetken, jolloin olet virkeimmilläsi',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 8,
          question: 'Impulsiivisten ostosten välttämisessä sinua palvelee',
          answers: [
            {
              answerId: 1,
              text: 'Nopan heitto päätöstilanteessa',
            },
            {
              answerId: 2,
              text: 'Rohkaisuryypyn ottaminen',
            },
            {
              answerId: 3,
              text: 'Lopullisen päätöksen siirtäminen aina seuraavaan päivään',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
      ],
    },
    {
      quizId: 6,
      topic: 'Sosiaaliset suhteet',
      previousScore: null,
      questions: [
        {
          questionId: 1,
          question: 'Sosiaaliset suhteet ovat tärkeitä, koska',
          answers: [
            {
              answerId: 1,
              text: 'Ihmisillä on luontainen tarve liittyä muihin ja tuntea kuuluvansa joukkoon',
            },
            {
              answerId: 2,
              text: 'Ilman niitä on vaikeampi saada työ- tai harjoittelupaikkaa, kun ei tunne ihmisiä',
            },
            {
              answerId: 3,
              text: 'Kavereiden määrä on suoraan verrannollinen onnellisuuden kokemukseen',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 2,
          question: 'Sosiaalisesti taitava ihminen',
          answers: [
            {
              answerId: 1,
              text: 'Tietää kaiken Neuvostoliiton aikaisesta talousjärjestelmästä',
            },
            {
              answerId: 2,
              text: 'Tuntee paljon ihmisiä',
            },
            {
              answerId: 3,
              text: 'Omaa kyvyn olla muiden ihmisten kanssa',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 3,
          question:
            'Mikä seuraavista asioita EI kuulu sosiaalisten taitojen hallintaan',
          answers: [
            {
              answerId: 1,
              text: 'Saan kerrottua asiani mahdollisimman nopeasti heti kun tapaan jonkun ihmisen',
            },
            {
              answerId: 2,
              text: 'Ryhmässä kuuntelen muita ja odotan omaa vuoroani asiani ilmaisemisessa',
            },
            {
              answerId: 3,
              text: 'Osaan eläytyä tilanteisiin ja osoittaa empaattisuutta ja tukea muille',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 4,
          question: 'Sosiaalisia taitoja kannattaa harjoitella',
          answers: [
            {
              answerId: 1,
              text: 'Keskustelemalla tuttujen ihmisten kanssa',
            },
            {
              answerId: 2,
              text: 'Puhumalla mahdollisimman paljon aina kun tulee tilaisuus',
            },
            {
              answerId: 3,
              text: 'Opiskelemalla paljon, jotta voi päteä muille keskustelutilanteissa',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 5,
          question:
            'Mielenterveystalo.fi -palvelun sosiaalisen jännittämisen omahoito-ohjelma on',
          answers: [
            {
              answerId: 1,
              text: 'Ilmainen, kaikille avoin ja nimettömästi tarjottava tuki sosiaalisten tilanteiden hallintaan',
            },
            {
              answerId: 2,
              text: 'Kuukausimaksullinen koulutusohjelma, jonka kulut voi vähentää verotuksessa',
            },
            {
              answerId: 3,
              text: 'Vain ammattilaisten tiukassa valvonnassa käytettävä palvelu',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 6,
          question: 'Rikas sosiaalinen elämä ja ihmisten tapaaminen',
          answers: [
            {
              answerId: 1,
              text: 'On aivojen ja mielen kehitykselle ja terveydelle ensiarvoisen tärkeää',
            },
            {
              answerId: 2,
              text: 'On turhaa, onhan some olemassa!',
            },
            {
              answerId: 3,
              text: 'Toimii parhaiten virtuaalisesti',
            },
          ],
          userAnswer: null,
          correctAnswer: 1,
        },
        {
          questionId: 7,
          question: 'Työpaikan porukoissa pärjää, kunhan muistaa',
          answers: [
            {
              answerId: 1,
              text: 'Esiintyä karskin kaikkitietäväisesti',
            },
            {
              answerId: 2,
              text: 'Juoruilla muista ja rakentaa erilaisia kuppikuntia',
            },
            {
              answerId: 3,
              text: 'Kuunnella työkavereita ja tarpeen mukaan tukea ja kannustaa heitä',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
        {
          questionId: 8,
          question: 'Miten vaalit ja rakennat omia ystävyyssuhteitasi?',
          answers: [
            {
              answerId: 1,
              text: 'Lainaamalla kavereilta rahaa, kun tarve yllättää',
            },
            {
              answerId: 2,
              text: 'Suhtautumalla epäluuloisesti kaikkiin uusiin ihmisiin ympäristössäsi',
            },
            {
              answerId: 3,
              text: 'Pyydä apua ja myös tarjoa sitä, kun joku sitä tarvitsee',
            },
          ],
          userAnswer: null,
          correctAnswer: 3,
        },
      ],
    },
  ];

  /* Randomize an array, used to randomize the order of questions and 
  answer options */
  randomize(array: question[] | answer[]) {
    let temp: question | answer;
    let ind1: number;
    let ind2: number;

    /* Randomizing implemented with basic swapping */
    for (let i = 0; i < array.length; i += 1) {
      ind1 = Math.floor(Math.random() * array.length);
      ind2 = Math.floor(Math.random() * array.length);
      temp = array[ind1] as question | answer;
      array[ind1] = array[ind2] as question | answer;
      array[ind2] = temp;
    }
  }

  /* Gather 10 random questions from the quizzes for a random quiz */
  getRandomQuiz(): question[] {
    /* Array that includes every question */
    let allQuestions: question[] = [];
    this.quizzes.forEach((quiz) => {
      quiz.questions.forEach((question) => {
        allQuestions.push(question);
      });
    });

    /* Array to store random questions,
    random questions are picked from allQuestions and removed from there
    to avoid duplicates,
    i is used as unique question id */
    const randomQuestions: question[] = [];
    for (let i = 0; i < 10; i += 1) {
      if (allQuestions.length == 0) break;

      const randomQuestion =
        allQuestions[Math.floor(Math.random() * allQuestions.length)];

      if (!randomQuestion) break;

      allQuestions = allQuestions.filter(
        (question) => question !== randomQuestion
      );
      randomQuestions.push({
        questionId: i,
        question: randomQuestion.question,
        answers: randomQuestion.answers,
        userAnswer: randomQuestion.userAnswer,
        correctAnswer: randomQuestion.correctAnswer,
      });
    }
    return randomQuestions;
  }

  /* get quizzes from server? dicuss the wanted implementation of quizzes with customer */
  getQuizzes() {}

  /* save the quiz answers 
  currently only saved to app memory */
  setQuizAnswers(quizId: Number) {
    const quiz = this.quizzes.find((quiz) => quiz.quizId == quizId);
    if (!quiz) return;
    let score = 0;
    quiz.questions.forEach((question) => {
      if (question.userAnswer == question.correctAnswer) score += 1;
    });
    quiz.previousScore = score;
  }
}

export default new QuizStore();
export type { quiz, question, answer };
