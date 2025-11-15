export async function getChatResponse(input, lang) {
  input = input.toLowerCase();

  // Back option always available after any deep menu
  const goBack = ["🔙 Go Back"];

  // Language-based texts
  const text = {
    marathi: {
      soil: "🧪 माती परीक्षण म्हणजे जमिनीतील पोषण घटक समजण्यासाठी केले जाणारे परीक्षण.",
      product:
        "🧴 उपजाऊ उत्पादनांमध्ये सेंद्रिय खत, बियाणे आणि माती सुधारक समाविष्ट आहेत.",
      equipment:
        "🚜 उपजाऊ ट्रॅक्टर अटॅचमेंट्स, स्प्रे पंप्स, आणि बीज रोपण यंत्रे पुरवते.",
      weather:
        "☀️ कृपया तुमचे जिल्हा / शहर / राज्य सांगा. मी पुढील 10 दिवसांचा हवामान अहवाल देईन.",
      other: "📞 तुम्हाला इतर काही मदत हवी आहे का?",
      back: "🔙 मागे जा",
    },
    hindi: {
      soil: "🧪 मिट्टी परीक्षण से पता चलता है कि मिट्टी में कौन से पोषक तत्व कम हैं।",
      product:
        "🧴 उपजाऊ उत्पादों में जैविक खाद, बीज और मृदा सुधारक शामिल हैं।",
      equipment:
        "🚜 उपजाऊ ट्रैक्टर अटैचमेंट्स, स्प्रे पंप्स और बीज बोने की मशीनें प्रदान करता है।",
      weather:
        "☀️ कृपया अपना जिला / शहर / राज्य बताएं। मैं अगले 10 दिनों का मौसम बताऊंगा।",
      other: "📞 क्या आपको किसी और मदद की ज़रूरत है?",
      back: "🔙 वापस जाएं",
    },
    english: {
      soil: "🧪 Soil testing helps farmers know what nutrients are missing in the soil.",
      product:
        "🧴 Upjaoo Products include organic fertilizers, seeds, and soil enhancers.",
      equipment:
        "🚜 Upjaoo provides tractor attachments, spray pumps, and seed planters.",
      weather:
        "☀️ Please share your district / city / state. I’ll show a 10-day forecast.",
      other: "📞 Do you need any other help?",
      back: "🔙 Go Back",
    },
  };

  const langSet =
    lang === "Marathi"
      ? text.marathi
      : lang === "Hindi"
      ? text.hindi
      : text.english;

  if (
    input.includes("soil") ||
    input.includes("माती") ||
    input.includes("मिट्टी")
  ) {
    return { text: langSet.soil, options: goBack };
  } else if (input.includes("product") || input.includes("उत्पादन")) {
    return { text: langSet.product, options: goBack };
  } else if (input.includes("equipment") || input.includes("यंत्र")) {
    return { text: langSet.equipment, options: goBack };
  } else if (input.includes("weather") || input.includes("हवामान")) {
    return {
      text:
        langSet.weather +
        "\n🌦️ Example 10-Day Forecast:\nDay 1: Sunny, 32°C\nDay 2: Cloudy, 30°C\nDay 3: Light Rain, 28°C\nDay 4: Sunny, 33°C\nDay 5: Humid, 31°C\nDay 6: Cloudy, 29°C\nDay 7: Rainy, 27°C\nDay 8: Windy, 30°C\nDay 9: Clear, 32°C\nDay 10: Partly Cloudy, 31°C",
      options: goBack,
    };
  } else if (input.includes("back") || input.includes("मागे")) {
    return {
      text: langSet.back,
      options: [
        "🧪 Soil Testing",
        "🧴 Upjaoo Products",
        "🚜 Farm Equipment",
        "☀️ Weather Report",
        "📞 Other Help",
      ],
    };
  } else {
    return {
      text: langSet.other,
      options: goBack,
    };
  }
}
