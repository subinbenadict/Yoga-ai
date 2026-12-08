// Language order everywhere: [English, Hindi, Sanskrit, Spanish, Tamil]
export const LANGS = [
  { label: "English", tts: ["en-US"], rec: "en-US" },
  { label: "हिन्दी (Hindi)", tts: ["hi-IN"], rec: "hi-IN" },
  { label: "संस्कृतम् (Sanskrit)", tts: ["sa-IN", "hi-IN"], rec: "hi-IN" }, // few devices have a Sanskrit voice; falls back to Hindi
  { label: "Español (Spanish)", tts: ["es-ES"], rec: "es-ES" },
  { label: "தமிழ் (Tamil)", tts: ["ta-IN"], rec: "ta-IN" },
];

export const M = {
  ok: ["Good! Pose detected successfully.", "बहुत अच्छा! आसन सही है।", "साधु! आसनं सम्यक् अस्ति।", "¡Muy bien! Postura detectada correctamente.", "நன்று! ஆசனம் சரியாக உள்ளது."],
  none: ["Step back so your full body is visible.", "पीछे हटें ताकि पूरा शरीर दिखे।", "पृष्ठतः गच्छतु, सम्पूर्णं शरीरं दृश्यताम्।", "Aléjate para que se vea todo tu cuerpo.", "முழு உடலும் தெரியும்படி பின்னே நில்லுங்கள்."],
  legs: ["Keep your legs straight.", "पैर सीधे रखें।", "पादौ ऋजू स्थापयतु।", "Mantén las piernas rectas.", "கால்களை நேராக வையுங்கள்."],
  arms: ["Straighten your arms.", "हाथ सीधे रखें।", "बाहू ऋजू स्थापयतु।", "Estira los brazos.", "கைகளை நேராக வையுங்கள்."],
  upright: ["Keep your body upright.", "शरीर सीधा रखें।", "शरीरं ऋजु स्थापयतु।", "Mantén el cuerpo erguido.", "உடலை நேராக வையுங்கள்."],
  hands_up: ["Raise your hands above your head.", "हाथ सिर के ऊपर उठाएँ।", "हस्तौ शिरसः उपरि उन्नयतु।", "Levanta las manos por encima de la cabeza.", "கைகளை தலைக்கு மேலே உயர்த்துங்கள்."],
  bend: ["Bend one knee more and balance.", "एक घुटना और मोड़ें और संतुलन रखें।", "एकं जानुं अधिकं वक्रीकरोतु, सन्तुलनं रक्षतु।", "Flexiona más una rodilla y mantén el equilibrio.", "ஒரு முழங்காலை மேலும் மடக்கி சமநிலை காக்கவும்."],
  straight1: ["Keep the other leg straight.", "दूसरा पैर सीधा रखें।", "अन्यं पादं ऋजुं स्थापयतु।", "Mantén la otra pierna recta.", "மற்ற காலை நேராக வையுங்கள்."],
  level: ["Lift your arms to shoulder height.", "हाथों को कंधों की ऊँचाई तक उठाएँ।", "बाहू स्कन्धसमौ उन्नयतु।", "Levanta los brazos a la altura de los hombros.", "கைகளை தோள் உயரத்திற்கு உயர்த்துங்கள்."],
  lunge: ["Bend the front knee deeper.", "आगे का घुटना और मोड़ें।", "अग्रिमं जानुं अधिकं वक्रीकरोतु।", "Flexiona más la rodilla delantera.", "முன் முழங்காலை இன்னும் மடக்கவும்."],
  tilt: ["Lean your torso sideways more.", "धड़ को और बगल में झुकाएँ।", "कायं पार्श्वतः अधिकं नमयतु।", "Inclina más el torso hacia un lado.", "உடலை பக்கவாட்டில் இன்னும் சாய்க்கவும்."],
  hips: ["Lift your hips up towards the ceiling.", "कूल्हों को छत की ओर उठाएँ।", "नितम्बौ ऊर्ध्वं उन्नयतु।", "Eleva las caderas hacia el techo.", "இடுப்பை மேலே உயர்த்துங்கள்."],
  fold: ["Sit back and fold your knees more.", "पीछे बैठें और घुटने और मोड़ें।", "पृष्ठतः उपविशतु, जानुनी अधिकं वक्रीकरोतु।", "Siéntate hacia atrás y flexiona más las rodillas.", "பின்னே அமர்ந்து முழங்கால்களை மடக்கவும்."],
  low: ["Lower your chest towards your thighs.", "छाती को जाँघों की ओर झुकाएँ।", "वक्षः ऊरू प्रति अवनमयतु।", "Baja el pecho hacia los muslos.", "மார்பை தொடைகளை நோக்கி தாழ்த்துங்கள்."],
};

export const UNKNOWN = [
  "Sorry, I can answer about the 6 poses: how to do them, benefits and precautions. Try: How do I do Tree Pose?",
  "क्षमा करें, मैं 6 आसनों के बारे में बता सकता हूँ: कैसे करें, लाभ और सावधानियाँ। पूछें: वृक्षासन कैसे करें?",
  "क्षम्यताम्, षण्णाम् आसनानां विधिः लाभः सावधानता च कथयितुं शक्नोमि। पृच्छतु: वृक्षासनं कथं करणीयम्?",
  "Lo siento, puedo responder sobre las 6 posturas: cómo hacerlas, beneficios y precauciones. Prueba: ¿Cómo hago la postura del árbol?",
  "மன்னிக்கவும், 6 ஆசனங்களை எப்படி செய்வது, பலன்கள், முன்னெச்சரிக்கைகள் பற்றி சொல்ல முடியும். கேளுங்கள்: மர ஆசனம் எப்படி செய்வது?",
];

// Knowledge base: how / good (benefits) / care (precautions), each in 5 languages
export const KB = {
  tadasana: {
    how: ["Stand with feet together, spine tall, shoulders relaxed, arms by your sides, and breathe evenly.",
      "पैर साथ रखकर सीधे खड़े हों, रीढ़ सीधी, कंधे ढीले, हाथ बगल में और सामान्य साँस लें।",
      "पादौ संयुज्य ऋजुः तिष्ठतु, मेरुदण्डः ऋजुः, स्कन्धौ शिथिलौ, बाहू पार्श्वयोः, श्वासः समः।",
      "Párate con los pies juntos, la columna erguida, los hombros relajados y respira con calma.",
      "கால்களை சேர்த்து, முதுகை நேராக வைத்து, தோள்களை தளர்த்தி, சீராக மூச்சு விட்டு நிற்கவும்."],
    good: ["Improves posture, balance and body awareness.", "मुद्रा, संतुलन और शरीर की जागरूकता सुधारता है।", "आसनं सन्तुलनं शरीरज्ञानं च वर्धयति।", "Mejora la postura, el equilibrio y la conciencia corporal.", "உடல் தோரணை, சமநிலை, உடல் விழிப்புணர்வை மேம்படுத்தும்."],
    care: ["If you feel dizzy, sit down. Keep knees soft if you have knee pain.", "चक्कर आए तो बैठ जाएँ। घुटने में दर्द हो तो घुटने थोड़े ढीले रखें।", "भ्रमः भवति चेत् उपविशतु, जानुपीडायां जानुनी शिथिले रक्षतु।", "Si te mareas, siéntate. Si te duelen las rodillas, no las bloquees.", "தலைசுற்றினால் உட்காரவும். முழங்கால் வலி இருந்தால் முழங்காலை இறுக்காமல் வைக்கவும்."],
  },
  vrikshasana: {
    how: ["Stand on one leg, place the other foot on the inner thigh or calf (not the knee), and join palms overhead.",
      "एक पैर पर खड़े हों, दूसरा पैर भीतरी जाँघ या पिंडली पर रखें (घुटने पर नहीं) और हाथ सिर के ऊपर जोड़ें।",
      "एकेन पादेन तिष्ठतु, अन्यं पादं ऊरोः अन्तः वा जङ्घायां स्थापयतु (जानुनि न), हस्तौ शिरसः उपरि संयोजयतु।",
      "Apóyate en una pierna, coloca el otro pie en el muslo interno o la pantorrilla (no en la rodilla) y junta las palmas sobre la cabeza.",
      "ஒரு காலில் நின்று, மற்றொரு பாதத்தை தொடையின் உட்புறம் அல்லது கணுக்கால் மேல் (முழங்காலில் அல்ல) வைத்து, கைகளை தலைக்கு மேல் கூப்பவும்."],
    good: ["Builds balance, focus and leg strength.", "संतुलन, एकाग्रता और पैरों की ताकत बढ़ाता है।", "आसनं सन्तुलनं एकाग्रतां पादबलं च वर्धयति।", "Desarrolla equilibrio, concentración y fuerza en las piernas.", "சமநிலை, கவனம், கால் வலிமையை அதிகரிக்கும்."],
    care: ["Use a wall for support. Never press the foot against the knee.", "सहारे के लिए दीवार का उपयोग करें। पैर को घुटने पर न दबाएँ।", "आधाराय भित्तिं उपयुञ्जीत। पादं जानुनि न निपीडयतु।", "Usa una pared como apoyo. Nunca presiones el pie contra la rodilla.", "சுவரின் ஆதரவை பயன்படுத்தவும். பாதத்தை முழங்காலில் அழுத்த வேண்டாம்."],
  },
  virabhadrasana: {
    how: ["Step your feet wide, bend the front knee over the ankle, keep the back leg straight, and extend both arms at shoulder height.",
      "पैर चौड़े रखें, आगे का घुटना टखने के ऊपर मोड़ें, पीछे का पैर सीधा रखें और दोनों हाथ कंधों की ऊँचाई तक फैलाएँ।",
      "पादौ विस्तीर्णौ स्थापयतु, अग्रिमं जानुं गुल्फस्य उपरि वक्रीकरोतु, पृष्ठपादं ऋजुं रक्षतु, बाहू स्कन्धसमौ प्रसारयतु।",
      "Separa mucho los pies, flexiona la rodilla delantera sobre el tobillo, mantén recta la pierna trasera y extiende los brazos a la altura de los hombros.",
      "கால்களை அகலமாக வைத்து, முன் முழங்காலை கணுக்காலுக்கு மேல் மடக்கி, பின் காலை நேராக வைத்து, கைகளை தோள் உயரத்தில் விரிக்கவும்."],
    good: ["Strengthens legs, shoulders and stamina.", "पैरों, कंधों और सहनशक्ति को मजबूत करता है।", "आसनं पादौ स्कन्धौ सहनशक्तिं च बलयति।", "Fortalece piernas, hombros y resistencia.", "கால்கள், தோள்கள், தாங்கும் திறனை வலுப்படுத்தும்."],
    care: ["Avoid if you have serious knee or hip problems. Do not let the front knee go past the ankle.", "घुटने या कूल्हे की गंभीर समस्या हो तो न करें। आगे का घुटना टखने से आगे न जाने दें।", "जानुनि कटौ वा गम्भीरपीडा चेत् न कुर्यात्। अग्रिमं जानुं गुल्फात् अग्रे न नयतु।", "Evítalo si tienes problemas graves de rodilla o cadera. No dejes que la rodilla pase del tobillo.", "கடுமையான முழங்கால் அல்லது இடுப்பு பிரச்சனை இருந்தால் தவிர்க்கவும். முன் முழங்கால் கணுக்காலைத் தாண்ட வேண்டாம்."],
  },
  trikonasana: {
    how: ["Keep legs wide and straight, reach one hand toward the front foot and the other up, and keep your chest open.",
      "पैर चौड़े और सीधे रखें, एक हाथ आगे के पैर की ओर और दूसरा ऊपर ले जाएँ, छाती खुली रखें।",
      "पादौ विस्तीर्णौ ऋजू स्थापयतु, एकं हस्तं अग्रपादं प्रति अन्यं ऊर्ध्वं नयतु, वक्षः विवृतं रक्षतु।",
      "Mantén las piernas separadas y rectas, lleva una mano hacia el pie delantero y la otra hacia arriba, con el pecho abierto.",
      "கால்களை அகலமாக நேராக வைத்து, ஒரு கையை முன் பாதம் நோக்கியும் மறு கையை மேலேயும் நீட்டி, மார்பை விரித்து வைக்கவும்."],
    good: ["Stretches legs, hips and spine; improves flexibility.", "पैर, कूल्हे और रीढ़ खिंचते हैं; लचीलापन बढ़ता है।", "आसनं पादौ कटिं मेरुदण्डं च प्रसारयति, लवचिकत्वं वर्धयति।", "Estira piernas, caderas y columna; mejora la flexibilidad.", "கால், இடுப்பு, முதுகெலும்பை நீட்டி நெகிழ்வுத்தன்மையை அதிகரிக்கும்."],
    care: ["Do not force the stretch. Keep a slight bend in the knees if you have back pain or tight hamstrings.", "ज़बरदस्ती न खींचें। पीठ दर्द या कड़ी हैमस्ट्रिंग हो तो घुटने थोड़े मुड़े रखें।", "बलात् न प्रसारयतु। पृष्ठपीडायां जानुनी किञ्चित् वक्रे रक्षतु।", "No fuerces el estiramiento. Flexiona un poco las rodillas si tienes dolor de espalda o isquiotibiales tensos.", "கட்டாயப்படுத்த வேண்டாம். முதுகு வலி இருந்தால் முழங்கால்களை சிறிது மடக்கி வைக்கவும்."],
  },
  downdog: {
    how: ["From hands and knees, lift your hips up and back to make an inverted V, with arms and legs as straight as comfortable.",
      "हाथों और घुटनों के बल से कूल्हों को ऊपर-पीछे उठाकर उल्टा 'V' बनाएँ, हाथ-पैर आराम से जितने सीधे हो सकें रखें।",
      "हस्ताभ्यां जानुभ्यां च स्थित्वा नितम्बौ ऊर्ध्वं पश्चात् च उन्नयतु, विपरीतः 'V' आकारः भवेत्, बाहू पादौ च सुखेन ऋजू।",
      "Desde manos y rodillas, eleva las caderas hacia arriba y atrás formando una V invertida, con brazos y piernas lo más rectos posible.",
      "கை, முழங்கால் நிலையிலிருந்து இடுப்பை மேலும் பின்னும் உயர்த்தி தலைகீழ் 'V' வடிவம் உருவாக்கவும்; கை, கால்களை வசதியாக நேராக வைக்கவும்."],
    good: ["Stretches the back and legs and strengthens arms and shoulders.", "पीठ और पैरों को खींचता है, हाथ और कंधों को मजबूत करता है।", "आसनं पृष्ठं पादौ च प्रसारयति, बाहू स्कन्धौ च बलयति।", "Estira la espalda y las piernas; fortalece brazos y hombros.", "முதுகு, கால்களை நீட்டி, கை, தோள்களை வலுப்படுத்தும்."],
    care: ["Ask a doctor first if you have a wrist injury, high blood pressure or are pregnant. Bend your knees if your back rounds.", "कलाई की चोट, उच्च रक्तचाप या गर्भावस्था में डॉक्टर से पूछें। पीठ गोल हो तो घुटने मोड़ें।", "मणिबन्धपीडा, उच्चरक्तचापः गर्भावस्था वा चेत् वैद्यं पृच्छतु। पृष्ठं वक्रं चेत् जानुनी वक्रीकरोतु।", "Consulta a un médico si tienes lesión de muñeca, hipertensión o embarazo. Flexiona las rodillas si se redondea la espalda.", "மணிக்கட்டு காயம், உயர் இரத்த அழுத்தம், கர்ப்பம் இருந்தால் மருத்துவரிடம் கேளுங்கள். முதுகு வளைந்தால் முழங்காலை மடக்கவும்."],
  },
  balasana: {
    how: ["Kneel, sit back on your heels, fold forward and rest your forehead on the floor with arms stretched ahead or beside you.",
      "घुटनों के बल बैठकर एड़ियों पर पीछे बैठें, आगे झुकें और माथा ज़मीन पर रखें, हाथ आगे या बगल में रखें।",
      "जानुभ्यां उपविश्य पार्ष्णिषु पश्चात् उपविशतु, अग्रे नमतु, भाले भूमिं स्थापयतु, बाहू अग्रे पार्श्वयोः वा।",
      "Arrodíllate, siéntate sobre los talones, inclínate hacia delante y apoya la frente en el suelo con los brazos estirados o a los lados.",
      "முழங்காலிட்டு குதிகால்களில் பின்னால் அமர்ந்து, முன்னால் குனிந்து நெற்றியை தரையில் வைத்து, கைகளை முன்னால் அல்லது பக்கத்தில் வைக்கவும்."],
    good: ["Relaxes the back, hips and mind.", "पीठ, कूल्हों और मन को आराम देता है।", "आसनं पृष्ठं कटिं मनः च शिथिलयति।", "Relaja la espalda, las caderas y la mente.", "முதுகு, இடுப்பு, மனதிற்கு ஓய்வு தரும்."],
    care: ["Avoid if you have a knee injury or are pregnant, or place a cushion between thighs and calves.", "घुटने की चोट या गर्भावस्था में न करें, या जाँघों और पिंडलियों के बीच तकिया रखें।", "जानुपीडायां गर्भावस्थायां वा न कुर्यात्, अथवा ऊरुजङ्घयोः मध्ये उपधानं स्थापयतु।", "Evítala si tienes una lesión de rodilla o estás embarazada, o coloca un cojín entre muslos y pantorrillas.", "முழங்கால் காயம் அல்லது கர்ப்பம் இருந்தால் தவிர்க்கவும், அல்லது தொடை-கெண்டைக்கால் இடையே தலையணை வைக்கவும்."],
  },
};

// Keywords used to understand a spoken/typed question (lowercase)
export const POSE_KW = {
  tadasana: ["tadasana", "mountain", "ताड़", "ताड", "पर्वत", "montaña", "montana", "மலை", "தாடாசன"],
  vrikshasana: ["vriksh", "tree", "वृक्ष", "árbol", "arbol", "மரம்", "விருட்ச", "விருக்ஷ"],
  virabhadrasana: ["virabhadra", "warrior", "वीरभद्र", "guerrero", "போர்", "வீரபத்"],
  trikonasana: ["trikon", "triangle", "त्रिकोण", "triángulo", "triangulo", "முக்கோண", "திரிகோண"],
  downdog: ["downward", "dog", "adho", "अधो", "perro", "நாய்", "அதோ"],
  balasana: ["balasana", "child", "बालासन", "niño", "nino", "குழந்தை", "பாலாசன"],
};
export const CARE_KW = ["caution", "careful", "safe", "avoid", "risk", "precaution", "सावधान", "सुरक्षित", "जोखिम", "precaución", "cuidado", "seguro", "evitar", "எச்சரிக்கை", "கவனம்", "பாதுகாப்பு", "தவிர்"];
export const GOOD_KW = ["benefit", "good for", "लाभ", "फायदा", "उपयोग", "beneficio", "பலன்", "பயன்"];
