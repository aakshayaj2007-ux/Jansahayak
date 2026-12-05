type Tr = { kn: string; hi: string }

const norm = (s: string) => s.trim().toLowerCase()

// Common required documents. Anything not listed here stays in English.
const DOCS: Record<string, Tr> = {
  'aadhaar card': { kn: 'ಆಧಾರ್ ಕಾರ್ಡ್', hi: 'आधार कार्ड' },
  'aadhaar': { kn: 'ಆಧಾರ್', hi: 'आधार' },
  'aadhaar number (as required by the scheme)': { kn: 'ಆಧಾರ್ ಸಂಖ್ಯೆ (ಯೋಜನೆಯ ಅಗತ್ಯದಂತೆ)', hi: 'आधार संख्या (योजना की आवश्यकता के अनुसार)' },
  'aadhaar card (age is checked from aadhaar)': { kn: 'ಆಧಾರ್ ಕಾರ್ಡ್ (ವಯಸ್ಸನ್ನು ಆಧಾರ್‌ನಿಂದ ಪರಿಶೀಲಿಸಲಾಗುತ್ತದೆ)', hi: 'आधार कार्ड (आयु आधार से जाँची जाती है)' },
  'aadhaar kyc': { kn: 'ಆಧಾರ್ ಕೆವೈಸಿ', hi: 'आधार केवाईसी' },
  'aadhaar and id proof': { kn: 'ಆಧಾರ್ ಮತ್ತು ಗುರುತಿನ ಪುರಾವೆ', hi: 'आधार और पहचान प्रमाण' },
  'aadhaar or other government id': { kn: 'ಆಧಾರ್ ಅಥವಾ ಇತರ ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ', hi: 'आधार या अन्य सरकारी पहचान पत्र' },
  'aadhaar of family members': { kn: 'ಕುಟುಂಬ ಸದಸ್ಯರ ಆಧಾರ್', hi: 'परिवार के सदस्यों का आधार' },
  'active bank account (aadhaar-seeded) for dbt': { kn: 'DBT ಗಾಗಿ ಸಕ್ರಿಯ ಬ್ಯಾಂಕ್ ಖಾತೆ (ಆಧಾರ್ ಜೋಡಣೆಯಾದದ್ದು)', hi: 'DBT के लिए सक्रिय बैंक खाता (आधार से जुड़ा)' },
  'land ownership records (state land records are used to identify beneficiaries)': { kn: 'ಭೂ ಮಾಲೀಕತ್ವದ ದಾಖಲೆಗಳು (ಫಲಾನುಭವಿಗಳನ್ನು ಗುರುತಿಸಲು ರಾಜ್ಯದ ಭೂ ದಾಖಲೆಗಳನ್ನು ಬಳಸಲಾಗುತ್ತದೆ)', hi: 'भूमि स्वामित्व के रिकॉर्ड (लाभार्थियों की पहचान के लिए राज्य के भूमि रिकॉर्ड उपयोग होते हैं)' },
  'name, age, gender and category (sc/st) details': { kn: 'ಹೆಸರು, ವಯಸ್ಸು, ಲಿಂಗ ಮತ್ತು ವರ್ಗ (SC/ST) ವಿವರಗಳು', hi: 'नाम, आयु, लिंग और श्रेणी (SC/ST) का विवरण' },
  'sats id': { kn: 'SATS ID (ವಿದ್ಯಾರ್ಥಿ ಗುರುತಿನ ಸಂಖ್ಯೆ)', hi: 'SATS ID (छात्र पहचान संख्या)' },
  'income certificate': { kn: 'ಆದಾಯ ಪ್ರಮಾಣಪತ್ರ', hi: 'आय प्रमाणपत्र' },
  'caste certificate (if applicable to the scheme)': { kn: 'ಜಾತಿ ಪ್ರಮಾಣಪತ್ರ (ಯೋಜನೆಗೆ ಅನ್ವಯಿಸಿದರೆ)', hi: 'जाति प्रमाणपत्र (यदि योजना पर लागू हो)' },
  'bank passbook (aadhaar-linked account)': { kn: 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ (ಆಧಾರ್ ಜೋಡಿತ ಖಾತೆ)', hi: 'बैंक पासबुक (आधार से जुड़ा खाता)' },
  'project report': { kn: 'ಯೋಜನಾ ವರದಿ', hi: 'परियोजना रिपोर्ट' },
  'educational certificate': { kn: 'ಶೈಕ್ಷಣಿಕ ಪ್ರಮಾಣಪತ್ರ', hi: 'शैक्षणिक प्रमाणपत्र' },
  'caste or special category certificate (if applicable)': { kn: 'ಜಾತಿ ಅಥವಾ ವಿಶೇಷ ವರ್ಗದ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)', hi: 'जाति या विशेष श्रेणी प्रमाणपत्र (यदि लागू हो)' },
  'rural area certificate (if applicable)': { kn: 'ಗ್ರಾಮೀಣ ಪ್ರದೇಶ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)', hi: 'ग्रामीण क्षेत्र प्रमाणपत्र (यदि लागू हो)' },
  'passport-size photograph': { kn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಫೋಟೋ', hi: 'पासपोर्ट आकार की फोटो' },
  'passport-size photographs': { kn: 'ಪಾಸ್‌ಪೋರ್ಟ್ ಗಾತ್ರದ ಫೋಟೋಗಳು', hi: 'पासपोर्ट आकार की फोटो' },
  'ration card (bpl, apl or antyodaya)': { kn: 'ಪಡಿತರ ಚೀಟಿ (ಬಿಪಿಎಲ್, ಎಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ)', hi: 'राशन कार्ड (बीपीएल, एपीएल या अंत्योदय)' },
  'bank account details': { kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆ ವಿವರಗಳು', hi: 'बैंक खाते का विवरण' },
  'mobile number': { kn: 'ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', hi: 'मोबाइल नंबर' },
  'valid government id proving karnataka residence (carry it while travelling)': { kn: 'ಕರ್ನಾಟಕದ ನಿವಾಸವನ್ನು ಸಾಬೀತುಪಡಿಸುವ ಮಾನ್ಯ ಸರ್ಕಾರಿ ಗುರುತಿನ ಚೀಟಿ (ಪ್ರಯಾಣಿಸುವಾಗ ಜೊತೆಗಿಡಿ)', hi: 'कर्नाटक में निवास साबित करने वाला मान्य सरकारी पहचान पत्र (यात्रा के समय साथ रखें)' },
  'degree or diploma certificate': { kn: 'ಪದವಿ ಅಥವಾ ಡಿಪ್ಲೊಮಾ ಪ್ರಮಾಣಪತ್ರ', hi: 'डिग्री या डिप्लोमा प्रमाणपत्र' },
  'proof of karnataka residence': { kn: 'ಕರ್ನಾಟಕ ನಿವಾಸದ ಪುರಾವೆ', hi: 'कर्नाटक निवास का प्रमाण' },
  'electricity account (rr) number': { kn: 'ವಿದ್ಯುತ್ ಖಾತೆ (RR) ಸಂಖ್ಯೆ', hi: 'बिजली खाता (RR) संख्या' },
  'proof of residence': { kn: 'ನಿವಾಸದ ಪುರಾವೆ', hi: 'निवास का प्रमाण' },
  'bpl or antyodaya ration card': { kn: 'ಬಿಪಿಎಲ್ ಅಥವಾ ಅಂತ್ಯೋದಯ ಪಡಿತರ ಚೀಟಿ', hi: 'बीपीएल या अंत्योदय राशन कार्ड' },
  'savings bank or post office account': { kn: 'ಉಳಿತಾಯ ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಖಾತೆ', hi: 'बचत बैंक या डाकघर खाता' },
  'consent for auto-debit': { kn: 'ಸ್ವಯಂ-ಕಡಿತಕ್ಕೆ ಒಪ್ಪಿಗೆ', hi: 'ऑटो-डेबिट की सहमति' },
  'savings bank account': { kn: 'ಉಳಿತಾಯ ಬ್ಯಾಂಕ್ ಖಾತೆ', hi: 'बचत बैंक खाता' },
  'mother and child protection (mcp) card': { kn: 'ತಾಯಿ ಮತ್ತು ಮಗು ರಕ್ಷಣಾ (MCP) ಕಾರ್ಡ್', hi: 'मातृ एवं शिशु सुरक्षा (MCP) कार्ड' },
  'bank or post office account': { kn: 'ಬ್ಯಾಂಕ್ ಅಥವಾ ಅಂಚೆ ಕಚೇರಿ ಖಾತೆ', hi: 'बैंक या डाकघर खाता' },
  'pregnancy registration details': { kn: 'ಗರ್ಭಾವಸ್ಥೆ ನೋಂದಣಿ ವಿವರಗಳು', hi: 'गर्भावस्था पंजीकरण का विवरण' },
  'land records (rtc in karnataka) or tenancy proof': { kn: 'ಜಮೀನು ದಾಖಲೆಗಳು (ಕರ್ನಾಟಕದಲ್ಲಿ RTC) ಅಥವಾ ಗೇಣಿ ಪುರಾವೆ', hi: 'भूमि रिकॉर्ड (कर्नाटक में RTC) या किरायेदारी का प्रमाण' },
  'address proof': { kn: 'ವಿಳಾಸದ ಪುರಾವೆ', hi: 'पते का प्रमाण' },
  'ration card': { kn: 'ಪಡಿತರ ಚೀಟಿ', hi: 'राशन कार्ड' },
  'proof of eligibility if asked': { kn: 'ಕೇಳಿದರೆ ಅರ್ಹತೆಯ ಪುರಾವೆ', hi: 'मांगे जाने पर पात्रता का प्रमाण' },
  'employer registration details': { kn: 'ಉದ್ಯೋಗದಾತರ ನೋಂದಣಿ ವಿವರಗಳು', hi: 'नियोक्ता के पंजीकरण का विवरण' },
  'family details': { kn: 'ಕುಟುಂಬದ ವಿವರಗಳು', hi: 'परिवार का विवरण' },
  'mobile number for otp': { kn: 'OTP ಗಾಗಿ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', hi: 'OTP के लिए मोबाइल नंबर' },
  'age proof': { kn: 'ವಯಸ್ಸಿನ ಪುರಾವೆ', hi: 'आयु का प्रमाण' },
  'bank passbook (aadhaar-linked)': { kn: 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್ (ಆಧಾರ್ ಜೋಡಿತ)', hi: 'बैंक पासबुक (आधार से जुड़ी)' },
  'ration card or income proof': { kn: 'ಪಡಿತರ ಚೀಟಿ ಅಥವಾ ಆದಾಯದ ಪುರಾವೆ', hi: 'राशन कार्ड या आय का प्रमाण' },
  'bpl or poor household proof': { kn: 'ಬಿಪಿಎಲ್ ಅಥವಾ ಬಡ ಕುಟುಂಬದ ಪುರಾವೆ', hi: 'बीपीएल या गरीब परिवार का प्रमाण' },
  'bank passbook': { kn: 'ಬ್ಯಾಂಕ್ ಪಾಸ್‌ಬುಕ್', hi: 'बैंक पासबुक' },
  'disability certificate showing type and percentage of disability': { kn: 'ಅಂಗವೈಕಲ್ಯದ ವಿಧ ಮತ್ತು ಶೇಕಡಾವಾರು ತೋರಿಸುವ ಅಂಗವೈಕಲ್ಯ ಪ್ರಮಾಣಪತ್ರ', hi: 'दिव्यांगता का प्रकार और प्रतिशत दर्शाने वाला दिव्यांगता प्रमाणपत्र' },
  'udid card (if available)': { kn: 'UDID ಕಾರ್ಡ್ (ಇದ್ದರೆ)', hi: 'UDID कार्ड (यदि उपलब्ध हो)' },
  'savings bank account or jan dhan account': { kn: 'ಉಳಿತಾಯ ಬ್ಯಾಂಕ್ ಖಾತೆ ಅಥವಾ ಜನ್ ಧನ್ ಖಾತೆ', hi: 'बचत बैंक खाता या जन धन खाता' },
  'mobile number linked with aadhaar': { kn: 'ಆಧಾರ್‌ಗೆ ಜೋಡಿಸಿದ ಮೊಬೈಲ್ ಸಂಖ್ಯೆ', hi: 'आधार से जुड़ा मोबाइल नंबर' },
  'proof of trade (as asked on the portal)': { kn: 'ವೃತ್ತಿಯ ಪುರಾವೆ (ಪೋರ್ಟಲ್‌ನಲ್ಲಿ ಕೇಳಿದಂತೆ)', hi: 'व्यवसाय का प्रमाण (पोर्टल पर माँगे अनुसार)' },
  'income proof': { kn: 'ಆದಾಯದ ಪುರಾವೆ', hi: 'आय का प्रमाण' },
  'declaration that the family owns no pucca house': { kn: 'ಕುಟುಂಬಕ್ಕೆ ಪಕ್ಕಾ ಮನೆ ಇಲ್ಲ ಎಂಬ ಘೋಷಣೆ', hi: 'यह घोषणा कि परिवार के पास पक्का मकान नहीं है' },
  'land or property papers (for house construction)': { kn: 'ಜಮೀನು ಅಥವಾ ಆಸ್ತಿ ದಾಖಲೆಗಳು (ಮನೆ ಕಟ್ಟಲು)', hi: 'भूमि या संपत्ति के कागज़ात (मकान बनाने के लिए)' },
  'job card (if available)': { kn: 'ಜಾಬ್ ಕಾರ್ಡ್ (ಇದ್ದರೆ)', hi: 'जॉब कार्ड (यदि उपलब्ध हो)' },
  'land or site proof': { kn: 'ಜಮೀನು ಅಥವಾ ನಿವೇಶನದ ಪುರಾವೆ', hi: 'भूमि या स्थल का प्रमाण' },
  'deprivation declaration or proof of poor household': { kn: 'ವಂಚಿತತೆಯ ಘೋಷಣೆ ಅಥವಾ ಬಡ ಕುಟುಂಬದ ಪುರಾವೆ', hi: 'अभाव घोषणा या गरीब परिवार का प्रमाण' },
  'ration card or family details': { kn: 'ಪಡಿತರ ಚೀಟಿ ಅಥವಾ ಕುಟುಂಬದ ವಿವರಗಳು', hi: 'राशन कार्ड या परिवार का विवरण' },
  'birth certificate of the girl child': { kn: 'ಹೆಣ್ಣು ಮಗುವಿನ ಜನನ ಪ್ರಮಾಣಪತ್ರ', hi: 'बालिका का जन्म प्रमाणपत्र' },
  'id and address proof of parent or guardian': { kn: 'ಪೋಷಕರು ಅಥವಾ ಪಾಲಕರ ಗುರುತು ಮತ್ತು ವಿಳಾಸದ ಪುರಾವೆ', hi: 'माता-पिता या अभिभावक का पहचान और पते का प्रमाण' },
  'land records (rtc in karnataka)': { kn: 'ಜಮೀನು ದಾಖಲೆಗಳು (ಕರ್ನಾಟಕದಲ್ಲಿ RTC)', hi: 'भूमि रिकॉर्ड (कर्नाटक में RTC)' },
  'caste or category certificate (if applicable)': { kn: 'ಜಾತಿ ಅಥವಾ ವರ್ಗ ಪ್ರಮಾಣಪತ್ರ (ಅನ್ವಯಿಸಿದರೆ)', hi: 'जाति या श्रेणी प्रमाणपत्र (यदि लागू हो)' },
  'previous mark sheet': { kn: 'ಹಿಂದಿನ ಅಂಕಪಟ್ಟಿ', hi: 'पिछली मार्कशीट' },
  'institute and admission details': { kn: 'ಸಂಸ್ಥೆ ಮತ್ತು ಪ್ರವೇಶದ ವಿವರಗಳು', hi: 'संस्थान और प्रवेश का विवरण' },
}

// "Who it is for" tags stored on each scheme.
const TARGETS: Record<string, Tr> = {
  farmers: { kn: 'ರೈತರು', hi: 'किसान' },
  small_farmers: { kn: 'ಸಣ್ಣ ರೈತರು', hi: 'छोटे किसान' },
  marginal_farmers: { kn: 'ಅತಿ ಸಣ್ಣ ರೈತರು', hi: 'सीमांत किसान' },
  tenant_farmers: { kn: 'ಗೇಣಿದಾರ ರೈತರು', hi: 'बटाईदार किसान' },
  sharecroppers: { kn: 'ಪಾಲುಗಾರ ರೈತರು', hi: 'साझेदार किसान' },
  students: { kn: 'ವಿದ್ಯಾರ್ಥಿಗಳು', hi: 'छात्र' },
  postgraduate_students: { kn: 'ಸ್ನಾತಕೋತ್ತರ ವಿದ್ಯಾರ್ಥಿಗಳು', hi: 'स्नातकोत्तर छात्र' },
  unemployed_graduates: { kn: 'ನಿರುದ್ಯೋಗಿ ಪದವೀಧರರು', hi: 'बेरोज़गार स्नातक' },
  diploma_holders: { kn: 'ಡಿಪ್ಲೊಮಾ ಹೊಂದಿರುವವರು', hi: 'डिप्लोमा धारक' },
  entrepreneurs: { kn: 'ಉದ್ಯಮಿಗಳು', hi: 'उद्यमी' },
  individuals_above_18: { kn: '18 ವರ್ಷ ಮೇಲ್ಪಟ್ಟ ವ್ಯಕ್ತಿಗಳು', hi: '18 वर्ष से अधिक आयु के व्यक्ति' },
  women: { kn: 'ಮಹಿಳೆಯರು', hi: 'महिलाएँ' },
  women_heads_of_household: { kn: 'ಕುಟುಂಬದ ಮಹಿಳಾ ಮುಖ್ಯಸ್ಥರು', hi: 'परिवार की महिला मुखिया' },
  pregnant_women: { kn: 'ಗರ್ಭಿಣಿಯರು', hi: 'गर्भवती महिलाएँ' },
  lactating_mothers: { kn: 'ಹಾಲುಣಿಸುವ ತಾಯಂದಿರು', hi: 'स्तनपान कराने वाली माताएँ' },
  girl_child: { kn: 'ಹೆಣ್ಣು ಮಗು', hi: 'बालिका' },
  parents: { kn: 'ಪೋಷಕರು', hi: 'माता-पिता' },
  households: { kn: 'ಕುಟುಂಬಗಳು', hi: 'परिवार' },
  bpl_households: { kn: 'ಬಿಪಿಎಲ್ ಕುಟುಂಬಗಳು', hi: 'बीपीएल परिवार' },
  antyodaya_households: { kn: 'ಅಂತ್ಯೋದಯ ಕುಟುಂಬಗಳು', hi: 'अंत्योदय परिवार' },
  low_income_households: { kn: 'ಕಡಿಮೆ ಆದಾಯದ ಕುಟುಂಬಗಳು', hi: 'कम आय वाले परिवार' },
  low_income_families: { kn: 'ಕಡಿಮೆ ಆದಾಯದ ಕುಟುಂಬಗಳು', hi: 'कम आय वाले परिवार' },
  poor_households: { kn: 'ಬಡ ಕುಟುಂಬಗಳು', hi: 'गरीब परिवार' },
  bank_account_holders: { kn: 'ಬ್ಯಾಂಕ್ ಖಾತೆದಾರರು', hi: 'बैंक खाताधारक' },
  unorganised_workers: { kn: 'ಅಸಂಘಟಿತ ವಲಯದ ಕಾರ್ಮಿಕರು', hi: 'असंगठित क्षेत्र के श्रमिक' },
  private_employees: { kn: 'ಖಾಸಗಿ ಉದ್ಯೋಗಿಗಳು', hi: 'निजी कर्मचारी' },
  factory_workers: { kn: 'ಕಾರ್ಖಾನೆ ಕಾರ್ಮಿಕರು', hi: 'फ़ैक्ट्री श्रमिक' },
  senior_citizens: { kn: 'ಹಿರಿಯ ನಾಗರಿಕರು', hi: 'वरिष्ठ नागरिक' },
  persons_with_disabilities: { kn: 'ವಿಕಲಚೇತನರು', hi: 'दिव्यांगजन' },
  artisans: { kn: 'ಕುಶಲಕರ್ಮಿಗಳು', hi: 'कारीगर' },
  craftspeople: { kn: 'ಕರಕುಶಲಗಾರರು', hi: 'शिल्पकार' },
  urban_poor: { kn: 'ನಗರದ ಬಡವರು', hi: 'शहरी गरीब' },
  first_time_home_buyers: { kn: 'ಮೊದಲ ಬಾರಿ ಮನೆ ಖರೀದಿಸುವವರು', hi: 'पहली बार मकान खरीदने वाले' },
  rural_poor: { kn: 'ಗ್ರಾಮೀಣ ಬಡವರು', hi: 'ग्रामीण गरीब' },
  homeless_families: { kn: 'ವಸತಿರಹಿತ ಕುಟುಂಬಗಳು', hi: 'बेघर परिवार' },
}

function pick(tr: Tr | undefined, lang: string): string | null {
  if (!tr) return null
  if (lang === 'kn') return tr.kn
  if (lang === 'hi') return tr.hi
  return null
}

export function localizeDoc(text: string, lang: string): string {
  return pick(DOCS[norm(text)], lang) ?? text
}

export function localizeTarget(token: string, lang: string): string {
  const p = pick(TARGETS[norm(token)], lang)
  if (p) return p
  const plain = token.replace(/_/g, ' ')
  return plain.charAt(0).toUpperCase() + plain.slice(1)
}