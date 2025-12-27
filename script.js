const message = `April 13, 2025

This is after nag himo kog message nila maam bimia and maam ching 

Hi, kabalo kong rare kaayu ni mahitabo, but i just want to express my feelings for you, ratzz hahahahah. Pero seryoso, i jist wanna tell you na gwapa kay ka, the way you look and the way you are. You are pure and genuine jud, like a big sister, caring like a mother, ang eligant like a true mature. There many things to like about you man gud, hala. Your cutie cheeks hahaha, naa pay smile na 10x ang ka kutieeeeeeee, the way you talk is very calm, though isok jud ka hehe, suplada🙄🙄, dali mapungot hahahha, pero ana na case anad nako ana nimo hahaha, immune nako kay cute pud kayka kung mapungot hehehe. Daghan nakog nadunggan na mga storya sa imo like maldita daw and etc. But in reality, dli man hahaha, prangka lang jud ka mo storya with no sugar coat which is diha ko mas na bilib ug ayu nimo, that personality of tours really catches my feelings, beeing pure and genuine with no plastic coasts. I really want to know you more, maong manghilabot ko usahay para pansinon pud ko nimo!!! Oo papansin ko ug samokan sorry, sala pud nimo nganong gwapa kayka, samot na kanang e clip nimo imong buhok, nya naa pay pagka messy gamay, naa pajud ang glasses +1000000 points ang ka gwapa, nganon ga glasses pajud oi, di na nuon ko maka iwas ug tanaw nimo pirmi, di makalikay ug sulyap nimo ba, waaaahhhhhh... sauna di kaayu ta mag pinansinay sa g11, and di pud kaayu ko familliar nimo gud, maulaw pa ba. I am very glad na gi seatmate ta ni maam, to know you, is the most beautiful moment that happened. Sauna im not really into F1, but karon since motanaw pud diay ka ana, na active na hinuon pud kog apil aning F1 hahahaha to yhe point na hahimog papercraft na F1 car, halag nagkalisud lisud nag cutting, para lang makapahambug nimo birada gihapon hahahaha. Also u made see things that i didn't even notice, u made me realize things, i know di ka aware ani but, thank you for being my seatmate, Our disney princess seatmate. Karon, kabalo kung panalagsa na jud ta magkita puhon inig college, i just want you to know na please if magkita ta, di unta ta mag ulaw2 ug approach ug mo pansin, di maulaw mo chat, di maulaw makig laag, ug di maulaw mo ila. We were once a classmate so please... don't be a stranger to me, MP. 

Til we meet again, dinsey princess.`;

function showLetter() {
  document.getElementById("introText").style.opacity = 0;
  document.querySelector(".btn").style.display = "none";

  setTimeout(() => {
    const letterBox = document.getElementById("letterBox");
    const typedText = document.getElementById("typedText");
    letterBox.style.display = "block";
    let i = 0;

    function typeWriter() {
      if (i < message.length) {
        typedText.innerHTML += message.charAt(i);
        i++;
        setTimeout(typeWriter, 30);
      }
    }

    typeWriter();
  }, 600);
}
