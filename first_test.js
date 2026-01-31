const playwright = require('playwright');

// Test inputs for Thanglish → Tamil transliteration
const testInputs = [
  // --- Positive cases ---
  { inputText: 'Vanakkam', expectedText: 'வணக்கம்' },
  { inputText: 'Nandri', expectedText: 'நன்றி' },
  { inputText: 'naan veettku poittu vanthen', expectedText: 'நான் வீட்டுக்கு போயிட்டு வந்தேன்' },
  { inputText: 'naan veedu poitu  saappita praku kovil povom', expectedText: 'நான் வீடு போயிடு  சாப்பிட பிறகு கோவில் போவோம்' },
  { inputText: 'Kashtam vandhaalum, thalai nimirthu nikkiraavan dhaan, kadaisila raja aaguraan', expectedText: 'கஷ்டம் வந்தாலும், தலை நிமிர்த்து நிக்கிறவன் தான், கடைசில ராஜா ஆகுறான்' },
  { inputText: 'kavanmaa kudu', expectedText: 'கவனமா குடு' },
  { inputText: 'nee enga irukka', expectedText: 'நீ எங்க இருக்க' },
  { inputText: 'naa poiren', expectedText: 'நா போகிறேன்' }, 
  { inputText: 'naan naaliku varala', expectedText: 'நான் நாளைக்கு வரல' },     
  { inputText: 'machan epdi irukka !', expectedText: 'மச்சான் எப்படி இருக்க !' },
  { inputText: 'dayavu seidhu enakku sollunga', expectedText: 'தயவு செய்து எனக்கு சொல்லுங்க' },
  { inputText: 'nalla nalla', expectedText: 'நல்ல நல்ல' },
  { inputText: 'notebook', expectedText: 'நோட்புக்' },
  { inputText: 'naan kudika poren', expectedText: 'நான் குடிக்க போறேன்' },
  { inputText: 'naan naliku varuven', expectedText: 'நான் நாளைக்கு வருவேன்' },
  { inputText: 'naaaga pannom', expectedText: 'நாங்க பண்ணோம்' },
  { inputText: 'plan plan', expectedText: 'பிளான் பிளான்' },
  { inputText: 'classku vaanga', expectedText: 'கிளாஸ்க்கு வாங்க' },
  { inputText: 'ungal vayasu enna?', expectedText: 'உங்கள் வயசு என்ன?' },
  { inputText: 'naan classku poi study panren.appuram library poi books eduthen', expectedText: 'நான் கிளாஸ்க்கு பொய் ஸ்டடி பண்றேன்.அப்புறம் லைப்ரரி பொய் புக்ஸ் எடுத்தேன்' },
  { inputText:   'naan',expectedText:'நான்'},
  { inputText: 'naa padiikala', expectedText: 'நா படிக்கல' },
  { inputText: 'dayavu seidhun vaa', expectedText: 'தயவு செய்தும் வா' },
  { inputText: 'anga vaa', expectedText: 'அங்க வா' },
 
  
  // --- Negative / limitation cases ---
 // Invalid / negative cases
  { inputText: 'naa 1000rs kudthen,naaliku meeting 10.30 am ku 12/01/25',expectedText: ' நா ௧௦௦௦ர்ஸ் குடித்தேன்,நாளைக்கு மீட்டிங் ௧௦.௩௦ அம கு ௧௨/௦௧/௨௫' },
  { inputText: 'machan4pm class irukku ', expectedText: 'மச்சான் ௪பம் கிளாஸ் இருக்கு' },
  { inputText: '5kg arisi vaangu', expectedText: '௫க்க் அருசி வாங்கு' },
  { inputText: 'naaschool poi w8 pannuren ', expectedText: 'நா ஸ்கூல் பொய் வ்௮ பண்ணுறேன் ' },
  { inputText: 'neelaptop work panniriyaa', expectedText: 'நீலப்டப் ஒர்க்கப்பண்ணிறியா ' },
  { inputText: 'naa naaliku 100 marks edupen!', expectedText: 'நா நாளைக்கு  ௧௦௦ மார்க்ஸ் எடுப்பேன்!' },
  { inputText: 'naliku12.55pm vaanga ', expectedText: 'நாளைக்கு ௧௨.௫௫பம் வாங்க' },
  { inputText: 'naliku f10b vaa', expectedText: 'நாளைக்கு பிளாப் வா' },
  { inputText: 'bottle vilai Rs 600', expectedText: 'பாட்டில் விலை ர்ச௬௦௦' },
  { inputText: 'ID  card kondu vaa', expectedText: 'ஈத் கொண்டு வா' },
];


(async function executeTamilTransliterationTest() {
  const browser = await playwright.chromium.launch({
    headless: false,
    slowMo: 50
  });

  const context = await browser.newContext();
  const page = await context.newPage();

  await page.goto('https://tamil.changathi.com/');
  await page.waitForTimeout(2500);

  const textarea = '#transliterateTextarea';

  for (const testCase of testInputs) {
    console.log(`\n🔍 Checking input: ${testCase.inputText}`);

    // Clear textarea
    await page.focus(textarea);
    await page.keyboard.down('Control');
    await page.keyboard.press('A');
    await page.keyboard.up('Control');
    await page.keyboard.press('Backspace');

    // Type input
    await page.type(textarea, testCase.inputText, { delay: 120 });
    await page.keyboard.press('Enter');

    await page.waitForTimeout(2000);

    const actualOutput = await page.$eval(
      textarea,
      el => el.value.trim()
    );

    if (actualOutput === testCase.expectedText) {
      console.log(` MATCHED | ${actualOutput}`);
    } else {
      console.log(
        ` NOT MATCHED | Output: ${actualOutput} | Expected: ${testCase.expectedText}`
      );
    }
  }

  await browser.close();
})();
