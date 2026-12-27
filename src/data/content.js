// All text on the site lives here. Keep it in step with the resume in /public.
export const links = {
  email: 'kavy.amrutiya@gmail.com',
  github: 'https://github.com/kavyamrutiya',
  linkedin: 'https://linkedin.com/in/kavy-amrutiya-773493317',
  leetcode: 'https://leetcode.com/u/24ce002_kavyamrutiya',
  resume: '/Kavy_Amrutiya_Resume.pdf',
}

// Test accuracy on 889 held-out images
export const hcrAccuracy = [
  { name: 'My earlier CNN, trained from scratch', value: 64.8, baseline: true },
  { name: 'ConvNeXt-Tiny, pretrained', value: 81.2 },
  { name: 'MambaVision-T, pretrained', value: 81.9 },
]

// Most frequent MambaVision-T mistakes: written letter, model's answer, count
export const confusions = [
  ['ભ', 'ધ', 6],
  ['ઇ', 'ઈ', 6],
  ['ઓ', 'ઔ', 6],
  ['અં', 'અઃ', 6],
  ['થ', 'ઘ', 5],
  ['ઔ', 'અં', 5],
]

export const sarPanels = [
  { src: '/sar/bolivia-radar.webp', label: 'Radar input', alt: 'Greyscale radar image of flooded land in Bolivia' },
  { src: '/sar/bolivia-truth.webp', label: 'Hand-labelled water', alt: 'The same image with labelled water in blue' },
  { src: '/sar/bolivia-pred.webp', label: 'Model prediction', alt: 'The same image with predicted water in blue' },
  { src: '/sar/bolivia-error.webp', label: 'Where it was wrong', alt: 'Error map: blue correct water, amber false alarms, red missed water' },
]

export const sarScores = [
  { region: 'Bolivia, held out', tiles: 3, f1: '0.86', iou: '0.76' },
  { region: 'India, never seen in training', tiles: 68, f1: '0.69', iou: '0.53' },
]

export const internship = [
  'Built a demand forecasting module for a point-of-sale system. It predicts stock needs from past sales, growth trends, weather signals and user-defined parameters.',
  'Extended the forecasts to raw materials through bill-of-materials mapping, which reduced manual reorder planning.',
  'Optimized SQL Server stored procedures with indexing and locking changes, cutting runtime from 8.2 s to under 380 ms.',
  'Delivered an Angular dashboard and ASP.NET Core REST APIs for tuning seasonality, promotion and weather sensitivity.',
]

export const otherProjects = [
  {
    name: 'Containerized task manager',
    text: 'Coursework app running as three Docker Compose services, with JWT login, API caching, and linting and API tests on every push.',
    stack: 'React, Express, MongoDB, Docker, GitHub Actions',
    url: 'https://github.com/kavyamrutiya/ITUE301-AWDF-Practicals',
  },
  {
    name: 'Digital prescriptions',
    text: 'Admin, doctor and pharmacy modules. Row-level locking keeps medicine stock correct, and a QR code retrieves each prescription.',
    stack: 'React, Express, MySQL',
    url: 'https://github.com/kavyamrutiya/DigitalPrescriptionManagementSystem',
  },
  {
    name: 'UniCollab',
    url: 'https://github.com/kavyamrutiya/unicollab',
    text: 'A platform where students find university projects by skill. 15 REST APIs cover profiles, listings, applications and faculty approval.',
    stack: 'React, Express, PostgreSQL',
  },
  {
    name: 'SMSHub',
    url: 'https://github.com/kavyamrutiya/smshub-dashboard',
    text: 'An SMS and WhatsApp campaign dashboard for 5 store locations, with Excel import and live delivery tracking.',
    stack: 'React, Node.js, SQL Server, Twilio',
  },
]

export const skills = [
  ['Machine learning', 'PyTorch, Scikit-learn, CNNs, U-Net, transfer learning, time-series forecasting'],
  ['Computer vision', 'OpenCV, image segmentation, image classification, feature engineering'],
  ['Generative AI', 'Large language models, prompt engineering, Ollama (Llama 3)'],
  ['Data', 'Pandas, NumPy, Matplotlib, Power BI, SQL, SQL Server, PostgreSQL, MySQL, MongoDB, Oracle'],
  ['Languages', 'Python, C++, Java, C#, JavaScript, TypeScript'],
  ['Web', 'ASP.NET Core, Node.js, Express, React, Angular'],
  ['Tools', 'Docker, GitHub Actions, Jest, Git, Azure DevOps, Linux'],
]

export const certificates = [
  ['Python Essentials for MLOps', 'Duke University, October 2026', 'https://coursera.org/verify/C8IBCKSD91ZO'],
  ['Power BI Data Analyst Professional Certificate', 'Microsoft, October 2026', 'https://coursera.org/verify/professional-cert/8RX3SUL3TK5I'],
  ['Data Analysis with Python', 'IBM, March 2026', 'https://coursera.org/verify/U8BWHQCLG03S'],
  ['Algorithm Design', 'BITS Pilani, March 2026', 'https://coursera.org/verify/4G6X8RDK70CG'],
  ['Back-End Apps with Node.js and Express', 'IBM, March 2026', 'https://coursera.org/verify/PZ8YG5F9148Y'],
  ['JavaScript Programming Essentials', 'IBM, March 2026', 'https://coursera.org/verify/PNA0FGQ8QFK8'],
]
