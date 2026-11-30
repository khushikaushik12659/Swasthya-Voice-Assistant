
const btn = document.getElementById("speakBtn");
const statusEl = document.getElementById("statusEl");
const resultEl = document.getElementById("resultEl");
const alertEl = document.getElementById("alertEl");

function speak(text) {
  if (!("speechSynthesis" in window)) {
    alert("Your browser does not support voice.");
    return;
  }

  window.speechSynthesis.cancel();

  const message = new SpeechSynthesisUtterance(text);
  const language = document.getElementById("language");

  message.lang = language ? language.value : "en-IN";
  message.rate = 1;

  message.onstart = () => console.log("Voice started");
  message.onerror = (event) => console.log("Voice error:", event.error);

  window.speechSynthesis.speak(message);
}


// Stop speaking
function stopSpeaking() {
  speechSynthesis.cancel();
}

// Old Health Information feature
function showHealthInfo() {
  document.getElementById("serviceResult").innerHTML = `
    <h2>Health Information</h2>
    <p>Select a topic to learn more.</p>
    <button onclick="showTopic('fever')">Fever</button>
    <button onclick="showTopic('cold')">Cold & Cough</button>
    <button onclick="showTopic('headache')">Headache</button>
    <button onclick="showTopic('lifestyle')">Healthy Lifestyle</button>
    <div id="topicDetails"></div>
  `;
}

function showTopic(topic) {
  const lang = document.getElementById("language").value;

  const information = {
    fever: {
      "hi-IN": "बुखार में आराम करें, पर्याप्त तरल पदार्थ लें और तापमान पर ध्यान दें। बुखार बना रहे या हालत बिगड़े तो डॉक्टर से मिलें।",
      "en-IN": "During fever, take rest, drink enough fluids and monitor your temperature. Consult a doctor if it persists or gets worse."
    },
    cold: {
      "hi-IN": "सर्दी और खांसी में आराम करें, तरल पदार्थ लें और साफ-सफाई रखें। सांस लेने में परेशानी हो तो तुरंत चिकित्सा सहायता लें।",
      "en-IN": "For a cold and cough, get enough rest, drink fluids and maintain hygiene. Seek medical help if breathing becomes difficult."
    },
    headache: {
      "hi-IN": "सिरदर्द में आराम करें और पर्याप्त पानी पिएं। अचानक या बहुत तेज सिरदर्द होने पर चिकित्सा सहायता लें।",
      "en-IN": "For a headache, rest and drink enough water. Seek medical help for a sudden or severe headache."
    },
    lifestyle: {
      "hi-IN": "संतुलित भोजन करें, पर्याप्त पानी पिएं, नियमित शारीरिक गतिविधि करें और पूरी नींद लें।",
      "en-IN": "Eat balanced meals, drink enough water, stay active and get sufficient sleep."
    }
  };

  const message = information[topic][lang];

  document.getElementById("topicDetails").innerHTML =
    `<p>${message}</p>`;

  speak(message);
}

// Disease information in Hindi and English
const diseases = {
  fever: {
    en: {
      title: "Fever",
      symptoms: "High body temperature, weakness, headache and body discomfort.",
      causes: "It can occur due to infections and other health conditions.",
      care: "Take rest, drink enough fluids and monitor body temperature.",
      doctor: "Consult a doctor if fever persists, gets worse or occurs with worrying symptoms."
    },
    hi: {
      title: "बुखार",
      symptoms: "शरीर का तापमान बढ़ना, कमजोरी, सिरदर्द और बदन में परेशानी।",
      causes: "यह संक्रमण या अन्य स्वास्थ्य समस्याओं के कारण हो सकता है।",
      care: "आराम करें, पर्याप्त तरल पदार्थ लें और शरीर का तापमान देखते रहें।",
      doctor: "बुखार बना रहे, बढ़े या अन्य गंभीर लक्षण हों तो डॉक्टर से मिलें।"
    }
  },

  cold: {
    en: {
      title: "Common Cold",
      symptoms: "Sneezing, runny nose, blocked nose and sore throat.",
      causes: "It is usually caused by viruses that spread between people.",
      care: "Rest, drink fluids and wash your hands regularly.",
      doctor: "Seek medical advice if symptoms become severe or breathing is difficult."
    },
    hi: {
      title: "सर्दी-जुकाम",
      symptoms: "छींक आना, नाक बहना, नाक बंद होना और गले में खराश।",
      causes: "यह आमतौर पर वायरस के कारण होता है।",
      care: "आराम करें, तरल पदार्थ लें और हाथ साफ रखें।",
      doctor: "लक्षण गंभीर हों या सांस लेने में परेशानी हो तो डॉक्टर से मिलें।"
    }
  },

  cough: {
    en: {
      title: "Cough",
      symptoms: "Repeated coughing, throat irritation and sometimes mucus.",
      causes: "It may happen due to infections, allergies or airway irritation.",
      care: "Drink fluids and avoid smoke and dust.",
      doctor: "Consult a doctor if cough lasts a long time or comes with breathing difficulty."
    },
    hi: {
      title: "खांसी",
      symptoms: "बार-बार खांसी आना, गले में जलन या बलगम होना।",
      causes: "यह संक्रमण, एलर्जी या सांस की नली में जलन के कारण हो सकती है।",
      care: "तरल पदार्थ लें और धुएं तथा धूल से बचें।",
      doctor: "खांसी लंबे समय तक रहे या सांस में परेशानी हो तो डॉक्टर से मिलें।"
    }
  },

  headache: {
    en: {
      title: "Headache",
      symptoms: "Pain or pressure in different parts of the head.",
      causes: "Possible causes include stress, lack of sleep, dehydration and other conditions.",
      care: "Take rest, drink water and take breaks from screens.",
      doctor: "Seek medical help for sudden, severe or unusual headaches."
    },
    hi: {
      title: "सिरदर्द",
      symptoms: "सिर के अलग-अलग हिस्सों में दर्द या दबाव महसूस होना।",
      causes: "तनाव, नींद की कमी, पानी की कमी या अन्य समस्याएं कारण हो सकती हैं।",
      care: "आराम करें, पानी पिएं और स्क्रीन से ब्रेक लें।",
      doctor: "अचानक बहुत तेज या असामान्य सिरदर्द होने पर चिकित्सा सहायता लें।"
    }
  },

  throat: {
    en: {
      title: "Sore Throat",
      symptoms: "Throat pain, dryness and discomfort while swallowing.",
      causes: "It may be caused by infections, allergies or irritation.",
      care: "Drink fluids and avoid things that irritate your throat.",
      doctor: "Consult a doctor if pain is severe or swallowing becomes difficult."
    },
    hi: {
      title: "गले में खराश",
      symptoms: "गले में दर्द, सूखापन और निगलने में परेशानी।",
      causes: "यह संक्रमण, एलर्जी या जलन के कारण हो सकती है।",
      care: "पर्याप्त तरल पदार्थ लें और गले में जलन करने वाली चीजों से बचें।",
      doctor: "दर्द गंभीर हो या निगलने में परेशानी हो तो डॉक्टर से मिलें।"
    }
  },

  acidity: {
    en: {
      title: "Acidity",
      symptoms: "Burning feeling in the chest or upper stomach and sometimes sour burps.",
      causes: "Stomach acid flowing back towards the food pipe can cause these symptoms.",
      care: "Notice which foods trigger symptoms and avoid lying down immediately after meals.",
      doctor: "Consult a doctor if symptoms happen frequently or are severe."
    },
    hi: {
      title: "एसिडिटी",
      symptoms: "सीने या पेट के ऊपरी हिस्से में जलन और खट्टी डकारें।",
      causes: "पेट का एसिड भोजन नली की ओर वापस आने से परेशानी हो सकती है।",
      care: "किन खाद्य पदार्थों से परेशानी होती है, ध्यान दें और खाने के तुरंत बाद न लेटें।",
      doctor: "बार-बार या गंभीर परेशानी होने पर डॉक्टर से मिलें।"
    }
  },

  stomach: {
    en: {
      title: "Stomach Pain",
      symptoms: "Pain, cramps or discomfort in the stomach.",
      causes: "Possible causes include indigestion, infections and other conditions.",
      care: "Rest and drink fluids. Avoid guessing the cause yourself.",
      doctor: "Seek medical advice for severe or persistent pain."
    },
    hi: {
      title: "पेट दर्द",
      symptoms: "पेट में दर्द, ऐंठन या असहजता।",
      causes: "बदहजमी, संक्रमण या अन्य समस्याएं इसका कारण हो सकती हैं।",
      care: "आराम करें और तरल पदार्थ लें। खुद से बीमारी का अनुमान न लगाएं।",
      doctor: "तेज या लगातार दर्द होने पर डॉक्टर से मिलें।"
    }
  },

  constipation: {
    en: {
      title: "Constipation",
      symptoms: "Hard stools, difficulty passing stool and less frequent bowel movements.",
      causes: "Low fibre intake, insufficient fluids and some health conditions may contribute.",
      care: "Eat fibre-rich foods, drink enough water and stay active.",
      doctor: "Consult a doctor if the problem continues or pain becomes severe."
    },
    hi: {
      title: "कब्ज",
      symptoms: "कठोर मल, शौच में परेशानी और सामान्य से कम बार मल त्याग।",
      causes: "कम फाइबर वाला भोजन, पानी की कमी या कुछ स्वास्थ्य समस्याएं कारण हो सकती हैं।",
      care: "फाइबर वाला भोजन खाएं, पर्याप्त पानी पिएं और सक्रिय रहें।",
      doctor: "समस्या बनी रहे या दर्द तेज हो तो डॉक्टर से मिलें।"
    }
  },

  diarrhoea: {
    en: {
      title: "Diarrhoea",
      symptoms: "Frequent loose or watery stools and sometimes stomach cramps.",
      causes: "It can happen due to infections or contaminated food and water.",
      care: "Drink safe fluids and use ORS as advised by a healthcare professional to prevent dehydration.",
      doctor: "Seek medical help if there are signs of dehydration, blood in stool or severe symptoms."
    },
    hi: {
      title: "दस्त",
      symptoms: "बार-बार पतला या पानी जैसा मल आना और कभी-कभी पेट में ऐंठन।",
      causes: "यह संक्रमण या दूषित भोजन और पानी के कारण हो सकता है।",
      care: "साफ तरल पदार्थ लें और पानी की कमी से बचने के लिए स्वास्थ्यकर्मी की सलाह के अनुसार ORS लें।",
      doctor: "पानी की कमी, मल में खून या गंभीर लक्षण होने पर चिकित्सा सहायता लें।"
    }
  },

  asthma: {
    en: {
      title: "Asthma",
      symptoms: "Wheezing, coughing, chest tightness and breathing difficulty.",
      causes: "It is a long-term condition in which the airways become inflamed and narrow.",
      care: "Follow the treatment plan given by a doctor and avoid known triggers.",
      doctor: "Seek medical help for worsening breathing problems. Severe breathing difficulty is an emergency."
    },
    hi: {
      title: "अस्थमा",
      symptoms: "सांस में सीटी जैसी आवाज, खांसी, सीने में जकड़न और सांस लेने में परेशानी।",
      causes: "इस स्थिति में सांस की नलियों में सूजन और सिकुड़न हो सकती है।",
      care: "डॉक्टर की दी गई उपचार योजना का पालन करें और परेशानी बढ़ाने वाली चीजों से बचें।",
      doctor: "सांस की परेशानी बढ़ने पर चिकित्सा सहायता लें। गंभीर सांस की तकलीफ आपातकाल है।"
    }
  },

  allergy: {
    en: {
      title: "Allergy",
      symptoms: "Sneezing, itching, skin rashes or watery eyes.",
      causes: "The immune system reacts to substances such as pollen, dust or certain foods.",
      care: "Avoid known triggers and discuss recurring symptoms with a doctor.",
      doctor: "Seek urgent help if there is swelling of the tongue or throat or difficulty breathing."
    },
    hi: {
      title: "एलर्जी",
      symptoms: "छींक आना, खुजली, त्वचा पर दाने या आंखों से पानी आना।",
      causes: "शरीर की प्रतिरक्षा प्रणाली धूल, पराग या कुछ खाद्य पदार्थों पर प्रतिक्रिया कर सकती है।",
      care: "एलर्जी बढ़ाने वाली चीजों से बचें और बार-बार परेशानी होने पर डॉक्टर से बात करें।",
      doctor: "जीभ या गले में सूजन अथवा सांस लेने में परेशानी हो तो तुरंत आपातकालीन सहायता लें।"
    }
  },

  diabetes: {
    en: {
      title: "Diabetes",
      symptoms: "Increased thirst, frequent urination, tiredness and sometimes blurred vision.",
      causes: "It occurs when the body does not make enough insulin or cannot use it properly.",
      care: "Regular check-ups, balanced meals and a doctor-guided care plan are important.",
      doctor: "A healthcare professional can check blood sugar and guide treatment."
    },
    hi: {
      title: "मधुमेह",
      symptoms: "ज्यादा प्यास लगना, बार-बार पेशाब आना, थकान और कभी-कभी धुंधला दिखना।",
      causes: "यह तब होता है जब शरीर पर्याप्त इंसुलिन नहीं बनाता या उसका सही उपयोग नहीं कर पाता।",
      care: "नियमित जांच, संतुलित भोजन और डॉक्टर की सलाह जरूरी है।",
      doctor: "ब्लड शुगर की जांच और उपचार के लिए स्वास्थ्य विशेषज्ञ से मिलें।"
    }
  },

  bp: {
    en: {
      title: "High Blood Pressure",
      symptoms: "It often has no noticeable symptoms, so regular checks are important.",
      causes: "Family history, lifestyle and other health factors may contribute.",
      care: "Follow a doctor's advice about food, activity and regular monitoring.",
      doctor: "Get your blood pressure checked and discuss high readings with a doctor."
    },
    hi: {
      title: "उच्च रक्तचाप",
      symptoms: "अक्सर इसके कोई स्पष्ट लक्षण नहीं होते, इसलिए नियमित जांच जरूरी है।",
      causes: "पारिवारिक इतिहास, जीवनशैली और अन्य स्वास्थ्य कारण इसमें भूमिका निभा सकते हैं।",
      care: "भोजन, गतिविधि और नियमित जांच के बारे में डॉक्टर की सलाह मानें।",
      doctor: "ब्लड प्रेशर की जांच करवाएं और अधिक रीडिंग आने पर डॉक्टर से बात करें।"
    }
  },

  anaemia: {
    en: {
      title: "Anaemia",
      symptoms: "Tiredness, weakness, dizziness and sometimes pale skin.",
      causes: "It can happen due to low iron, vitamin deficiencies or other conditions.",
      care: "Eat a balanced diet and get tested if anaemia is suspected.",
      doctor: "A doctor can identify the cause and recommend suitable treatment."
    },
    hi: {
      title: "खून की कमी",
      symptoms: "थकान, कमजोरी, चक्कर आना और कभी-कभी त्वचा का पीला दिखना।",
      causes: "आयरन या विटामिन की कमी और अन्य स्वास्थ्य समस्याएं इसका कारण हो सकती हैं।",
      care: "संतुलित भोजन करें और शक होने पर जांच करवाएं।",
      doctor: "कारण जानने और सही उपचार के लिए डॉक्टर से मिलें।"
    }
  },

  dengue: {
    en: {
      title: "Dengue",
      symptoms: "High fever, headache, body pain, nausea and sometimes rash.",
      causes: "Dengue is caused by a virus spread through infected Aedes mosquitoes.",
      care: "Prevent mosquito bites and remove standing water around your home.",
      doctor: "Get medical advice if dengue is suspected. Severe stomach pain, bleeding or unusual weakness need urgent care."
    },
    hi: {
      title: "डेंगू",
      symptoms: "तेज बुखार, सिरदर्द, बदन दर्द, मतली और कभी-कभी त्वचा पर दाने।",
      causes: "यह संक्रमित एडीज मच्छर के काटने से फैलने वाले वायरस के कारण होता है।",
      care: "मच्छरों से बचें और घर के आसपास पानी जमा न होने दें।",
      doctor: "डेंगू का शक हो तो डॉक्टर से मिलें। तेज पेट दर्द, रक्तस्राव या असामान्य कमजोरी में तुरंत सहायता लें।"
    }
  },

  malaria: {
    en: {
      title: "Malaria",
      symptoms: "Fever, chills, sweating, headache and tiredness.",
      causes: "It is caused by parasites spread through infected Anopheles mosquitoes.",
      care: "Prevent mosquito bites and avoid stagnant water around the home.",
      doctor: "Fever after possible mosquito exposure needs medical testing and advice."
    },
    hi: {
      title: "मलेरिया",
      symptoms: "बुखार, ठंड लगना, पसीना आना, सिरदर्द और थकान।",
      causes: "यह संक्रमित मादा एनोफिलीज मच्छर से फैलने वाले परजीवी के कारण होता है।",
      care: "मच्छरों से बचें और घर के आसपास पानी जमा न होने दें।",
      doctor: "मच्छर के संपर्क के बाद बुखार आए तो जांच और डॉक्टर की सलाह लें।"
    }
  },

  chickenpox: {
    en: {
      title: "Chickenpox",
      symptoms: "An itchy rash with small fluid-filled blisters, sometimes with fever.",
      causes: "It is caused by the varicella-zoster virus and spreads easily between people.",
      care: "Avoid close contact with others and keep the skin clean. Ask a doctor for advice.",
      doctor: "Consult a doctor, especially for infants, adults, pregnant people or people with weak immunity."
    },
    hi: {
      title: "चेचक (चिकनपॉक्स)",
      symptoms: "खुजली वाले दाने और पानी भरे छोटे फफोले, कभी-कभी बुखार भी।",
      causes: "यह वैरिसेला-जॉस्टर वायरस के कारण होता है और आसानी से फैल सकता है।",
      care: "दूसरों के बहुत पास जाने से बचें, त्वचा साफ रखें और डॉक्टर की सलाह लें।",
      doctor: "विशेषकर छोटे बच्चों, वयस्कों, गर्भवती लोगों या कमजोर प्रतिरक्षा वाले लोगों को डॉक्टर से मिलना चाहिए।"
    }
  }
};

// Show full information when a disease is selected
function showDisease(name) {
  const lang = document.getElementById("language").value;
  const language = lang === "hi-IN" ? "hi" : "en";

  const data = diseases[name];

  if (!data) return;

  const info = data[language];

  const labels = language === "hi"
    ? {
        symptoms: "सामान्य लक्षण",
        causes: "संभावित कारण",
        care: "बचाव और देखभाल",
        doctor: "डॉक्टर से कब मिलें",
        listen: "जानकारी सुनें",
        stop: "आवाज रोकें"
      }
    : {
        symptoms: "Common Symptoms",
        causes: "Possible Causes",
        care: "Prevention and Care",
        doctor: "When to See a Doctor",
        listen: "Listen to Information",
        stop: "Stop Voice"
      };

  const details = document.getElementById("diseaseDetails");

  details.innerHTML = `
    <div class="disease-detail-card">
      <h2>${info.title}</h2>

      <h3>${labels.symptoms}</h3>
      <p>${info.symptoms}</p>

      <h3>${labels.causes}</h3>
      <p>${info.causes}</p>

      <h3>${labels.care}</h3>
      <p>${info.care}</p>

      <h3>${labels.doctor}</h3>
      <p>${info.doctor}</p>

      <button onclick="speakDisease('${name}')">
         ${labels.listen}
      </button>

      <button onclick="stopSpeaking()">
         ${labels.stop}
      </button>
    </div>
  `;

  details.scrollIntoView({ behavior: "smooth" });

  speakDisease(name);
}

// Speak all disease information
function speakDisease(name) {
  const lang = document.getElementById("language").value;
  const language = lang === "hi-IN" ? "hi" : "en";
  const info = diseases[name][language];

  const message = [
    info.title,
    info.symptoms,
    info.causes,
    info.care,
    info.doctor
  ].join(". ");

  speak(message);
}

// Hospital Finder
function findHospitals() {
  const lang = document.getElementById("language").value;

  const message = lang === "hi-IN"
    ? "आपके आस-पास के अस्पताल खोजे जा रहे हैं। कृपया Google Maps देखें।"
    : "Searching for hospitals near you. Please check Google Maps.";

  document.getElementById("serviceResult").textContent = message;
  speak(message);

  window.open("https://www.google.com/maps/search/hospitals+near+me");
}

// Emergency Support
function showEmergency() {
  const lang = document.getElementById("language").value;

  const message = lang === "hi-IN"
    ? "यह आपातकालीन स्थिति हो सकती है। कृपया तुरंत 112 पर संपर्क करें। एम्बुलेंस सहायता के लिए 108 पर भी संपर्क कर सकते हैं।"
    : "This may be an emergency. Please contact 112 immediately. You may also contact 108 for ambulance assistance.";

  document.getElementById("serviceResult").textContent = message;
  speak(message);
}

// Emergency word checking
const dangerWords = [
  "सीने में दर्द", "सांस नहीं", "सांस लेने में तकलीफ",
  "बेहोश", "खून बहुत", "दौरा", "ज़हर", "जहर", "लकवा",
  "seene mein dard", "saans nahi", "behosh",
  "chest pain", "can't breathe", "cannot breathe",
  "breathing problem", "unconscious", "heavy bleeding",
  "seizure", "stroke", "poison"
];

function isEmergency(text) {
  const t = text.toLowerCase();
  return dangerWords.some(word => t.includes(word));
}

// Voice Recognition
const SR = window.SpeechRecognition || window.webkitSpeechRecognition;

if (btn && statusEl && resultEl && alertEl) {
  if (!SR) {
    statusEl.textContent = "Please open this page in Google Chrome.";
  } else {
    const recognition = new SR();

    btn.onclick = () => {
      alertEl.textContent = "";
      statusEl.textContent = "Listening...";
      recognition.lang = document.getElementById("language").value;

      try {
        recognition.start();
      } catch (error) {
        statusEl.textContent = "Please wait and try again.";
      }
    };

    recognition.onresult = (event) => {
      const text = event.results[0][0].transcript;

      resultEl.textContent = text;
      statusEl.textContent = "Done. Press the button to speak again.";

      if (isEmergency(text)) {
        const lang = document.getElementById("language").value;

        const message = lang === "hi-IN"
          ? "यह आपातकालीन स्थिति हो सकती है। कृपया तुरंत 112 पर संपर्क करें।"
          : "This may be an emergency. Please contact 112 immediately.";

        alertEl.textContent = "⚠️ " + message;
        speak(message);
        return;
      }

      const lang = document.getElementById("language").value;

      const answer = lang === "hi-IN"
        ? "नमस्ते! मैं स्वास्थ्य वॉइस असिस्टेंट हूं। मैं आपको सामान्य स्वास्थ्य जानकारी दे सकता हूं।"
        : "Hello! I am Swasthya Voice Assistant. I can help you with basic health information.";

      speak(answer);
    };

    recognition.onerror = () => {
      statusEl.textContent = "Could not hear you. Please try again.";
    };
  }
}

function searchHospital(type) {
  const url = "https://www.google.com/maps/search/" + encodeURIComponent(type);
  window.open(url, "_blank");
}

