// data/questions.js
const questionsBank = [
  {
    id: 'q1',
    question: 'What is the capital of France?',
    options: ['Berlin', 'Madrid', 'Paris', 'Rome'],
    correctIndex: 2
  },
  {
    id: 'q2',
    question: '2 + 2 * 2 = ?',
    options: ['6', '8', '4', '2'],
    correctIndex: 0
  },
  {
    id: 'q3',
    question: 'Which platform(s) can React Native target?',
    options: ['iOS only', 'Android only', 'iOS & Android', 'Web only'],
    correctIndex: 2
  },
  {
    id: 'q4',
    question: 'Which company maintains React?',
    options: ['Google', 'Facebook (Meta)', 'Microsoft', 'Apple'],
    correctIndex: 1
  },
  {
    id: 'q5',
    question: 'What does DOM stand for?',
    options: ['Document Object Model', 'Data Object Model', 'Digital Object Model', 'Document Oriented Model'],
    correctIndex: 0
  },
  {
    id: 'q6',
    question: 'Which hook is used for side effects in React?',
    options: ['useState', 'useEffect', 'useContext', 'useReducer'],
    correctIndex: 1
  },
  {
    id: 'q7',
    question: 'What is the default port for MongoDB?',
    options: ['3000', '8080', '27017', '5432'],
    correctIndex: 2
  },
  {
    id: 'q8',
    question: 'Which HTTP method is used to update data?',
    options: ['GET', 'POST', 'PUT', 'DELETE'],
    correctIndex: 2
  },
  {
    id: 'q9',
    question: 'What does NPM stand for?',
    options: ['Node Package Manager', 'New Project Module', 'Network Protocol Manager', 'Node Program Manager'],
    correctIndex: 0
  },
  {
    id: 'q10',
    question: 'Which is NOT a JavaScript data type?',
    options: ['String', 'Boolean', 'Float', 'Symbol'],
    correctIndex: 2
  },
  {
    id: 'q11',
    question: 'What is the Virtual DOM in React?',
    options: ['A real DOM copy', 'A lightweight DOM representation', 'A browser API', 'A database'],
    correctIndex: 1
  },
  {
    id: 'q12',
    question: 'Which operator is used for strict equality in JavaScript?',
    options: ['==', '===', '=', '!='],
    correctIndex: 1
  },
  {
    id: 'q13',
    question: 'What does CSS stand for?',
    options: ['Cascading Style Sheets', 'Creative Style System', 'Computer Style Sheets', 'Colorful Style Sheets'],
    correctIndex: 0
  },
  {
    id: 'q14',
    question: 'Which method adds an element to the end of an array?',
    options: ['shift()', 'unshift()', 'push()', 'pop()'],
    correctIndex: 2
  },
  {
    id: 'q15',
    question: 'What is Express.js?',
    options: ['A database', 'A frontend framework', 'A Node.js web framework', 'A testing library'],
    correctIndex: 2
  },
  {
    id: 'q16',
    question: 'Which command creates a new React app?',
    options: ['npm create react', 'npx create-react-app', 'npm init react', 'react new app'],
    correctIndex: 1
  },
  {
    id: 'q17',
    question: 'What does JSON stand for?',
    options: ['JavaScript Object Notation', 'Java Standard Object Notation', 'JavaScript Oriented Network', 'Java Secure Object Node'],
    correctIndex: 0
  },
  {
    id: 'q18',
    question: 'Which is the correct way to declare a constant in JavaScript?',
    options: ['const x = 5', 'constant x = 5', 'let x = 5', 'var x = 5'],
    correctIndex: 0
  },
  {
    id: 'q19',
    question: 'What is the purpose of useCallback hook?',
    options: ['Manage state', 'Memoize functions', 'Handle side effects', 'Create context'],
    correctIndex: 1
  },
  {
    id: 'q20',
    question: 'Which status code indicates success in HTTP?',
    options: ['404', '500', '200', '301'],
    correctIndex: 2
  },
  {
    id: 'q21',
    question: 'What is middleware in Express?',
    options: ['A database layer', 'Functions that execute during request-response cycle', 'A frontend component', 'A CSS framework'],
    correctIndex: 1
  },
  {
    id: 'q22',
    question: 'Which hook manages complex state logic?',
    options: ['useState', 'useReducer', 'useEffect', 'useMemo'],
    correctIndex: 1
  },
  {
    id: 'q23',
    question: 'What does API stand for?',
    options: ['Application Programming Interface', 'Advanced Programming Interface', 'Application Process Integration', 'Automated Programming Interface'],
    correctIndex: 0
  },
  {
    id: 'q24',
    question: 'Which method is used to find an element in an array?',
    options: ['search()', 'find()', 'locate()', 'get()'],
    correctIndex: 1
  },
  {
    id: 'q25',
    question: 'What is props in React?',
    options: ['Properties passed to components', 'Component state', 'Lifecycle methods', 'Event handlers'],
    correctIndex: 0
  },
  {
    id: 'q26',
    question: 'Which database is part of the MERN stack?',
    options: ['MySQL', 'PostgreSQL', 'MongoDB', 'Oracle'],
    correctIndex: 2
  },
  {
    id: 'q27',
    question: 'What does async/await help with?',
    options: ['Styling components', 'Handling asynchronous operations', 'Routing', 'State management'],
    correctIndex: 1
  },
  {
    id: 'q28',
    question: 'Which keyword creates a promise?',
    options: ['new Promise()', 'create Promise()', 'Promise.new()', 'async Promise()'],
    correctIndex: 0
  },
  {
    id: 'q29',
    question: 'What is JWT used for?',
    options: ['Styling', 'Authentication', 'Database queries', 'Routing'],
    correctIndex: 1
  },
  {
    id: 'q30',
    question: 'Which method converts JSON to JavaScript object?',
    options: ['JSON.parse()', 'JSON.stringify()', 'JSON.convert()', 'JSON.toObject()'],
    correctIndex: 0
  },
  {
    id: 'q31',
    question: 'What is the purpose of package.json?',
    options: ['Store passwords', 'Manage project dependencies', 'Style configuration', 'Database schema'],
    correctIndex: 1
  },
  {
    id: 'q32',
    question: 'Which array method creates a new array?',
    options: ['forEach()', 'map()', 'find()', 'includes()'],
    correctIndex: 1
  },
  {
    id: 'q33',
    question: 'What does CORS stand for?',
    options: ['Cross-Origin Resource Sharing', 'Central Origin Request System', 'Cross-Object Resource Security', 'Common Origin Response Sharing'],
    correctIndex: 0
  },
  {
    id: 'q34',
    question: 'Which is NOT a lifecycle method in React?',
    options: ['componentDidMount', 'componentWillUpdate', 'componentRender', 'componentWillUnmount'],
    correctIndex: 2
  },
  {
    id: 'q35',
    question: 'What is Node.js built on?',
    options: ['Python engine', 'V8 JavaScript engine', 'Java Virtual Machine', 'Ruby runtime'],
    correctIndex: 1
  },
  {
    id: 'q36',
    question: 'Which HTTP method retrieves data?',
    options: ['POST', 'PUT', 'GET', 'DELETE'],
    correctIndex: 2
  },
  {
    id: 'q37',
    question: 'What is Redux used for?',
    options: ['Routing', 'State management', 'API calls', 'Styling'],
    correctIndex: 1
  },
  {
    id: 'q38',
    question: 'Which symbol starts a template literal?',
    options: ['Single quote', 'Double quote', 'Backtick', 'Forward slash'],
    correctIndex: 2
  },
  {
    id: 'q39',
    question: 'What does REST stand for?',
    options: ['Representational State Transfer', 'Remote Execution State Transfer', 'Resource Encoding State Transfer', 'Relational State Transfer'],
    correctIndex: 0
  },
  {
    id: 'q40',
    question: 'Which hook allows subscribing to context?',
    options: ['useState', 'useEffect', 'useContext', 'useRef'],
    correctIndex: 2
  }
];

export default questionsBank;

