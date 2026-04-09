// 1. ข้อมูลคำถาม 10 ข้อ
const questions = [
    "1. ฉันชอบวางแผนและควบคุมสถานการณ์เพื่อให้ทุกอย่างเป็นไปตามเป้าหมายเป๊ะๆ",
    "2. เมื่อพบทางแยก ฉันมักจะเชื่อสัญชาตญาณความรู้สึกมากกว่าแผนที่หรือข้อมูล",
    "3. ฉันกล้าพุ่งชนเป้าหมายและพร้อมลุยไปข้างหน้า แม้จะยังไม่เห็นทางออก",
    "4. ฉันรักอิสระ ชอบทำอะไรนอกกรอบ และพร้อมเปิดรับการผจญภัยใหม่ๆ เสมอ",
    "5. ฉันให้ความสำคัญกับความยุติธรรม กฎกติกา และความถูกต้องเหนือสิ่งอื่นใด",
    "6. ฉันมีความสุขที่ได้ซัพพอร์ตผู้อื่น และเป็นศูนย์รวมพลังบวกให้กับทีม",
    "7. ฉันชอบแยกแยะข้อมูล วิเคราะห์สถิติ และมองหาแพทเทิร์นที่คนอื่นไม่เห็น",
    "8. ฉันต้องการเวลาส่วนตัวสูงมาก เพื่อโฟกัสกับสิ่งที่ตัวเองสนใจอย่างจริงจัง",
    "9. เมื่อเผชิญกับความโกลาหล ฉันสามารถจัดการระบบให้กลับมาสมดุลได้",
    "10. ฉันสามารถตัดสินใจเรื่องยากๆ ได้อย่างเด็ดขาดโดยไม่ลังเล"
];

// 2. ข้อมูลตัวละคร 8 ตัว
const characters = [
    { name: "The Chariot", desc: "กล้าหาญ มุ่งมั่น มีสไตล์โดดเด่น พร้อมพุ่งชนทุกเป้าหมายโดยไม่กลัวอุปสรรค", min: -30, max: -20 },
    { name: "The Emperor", desc: "ผู้นำโดยกำเนิด เด็ดขาด วางแผนกลยุทธ์และควบคุมสถานการณ์ได้ดีเยี่ยม", min: -19, max: -12 },
    { name: "The High Priestess", desc: "สายลึกลับ เข้าใจภาพรวมอย่างลึกซึ้ง และใช้สัญชาตญาณในการนำทางได้อย่างแม่นยำ", min: -11, max: -5 },
    { name: "The Fool", desc: "รักอิสระ ไม่ยึดติดกับกรอบเดิมๆ มองโลกในมุมมองใหม่ และพร้อมกระโจนเข้าหาสิ่งท้าทาย", min: -4, max: 2 },
    { name: "Justice", desc: "สายจัดการระบบ เป๊ะเรื่องข้อมูล เป็นกลาง และสามารถจัดสมดุลทุกอย่างได้อย่างไร้ที่ติ", min: 3, max: 9 },
    { name: "The Star", desc: "เปล่งประกาย เป็นศูนย์รวมจิตใจ คอยซัพพอร์ตและมอบความหวังให้ทุกคนในทีม", min: 10, max: 16 },
    { name: "The Magician", desc: "สายวิเคราะห์ ช่างสังเกต มองเห็นแพทเทิร์นที่ซ่อนอยู่ และพลิกแพลงสถานการณ์ได้เก่ง", min: 17, max: 23 },
    { name: "The Hermit", desc: "สายสันโดษ โฟกัสขั้นสุด สติปัญญาเฉียบแหลม และแก้ปัญหาเฉพาะหน้าได้อย่างยอดเยี่ยม", min: 24, max: 30 }
];

// 3. ตัวแปรควบคุมระบบ
let currentStep = 0;
let userAnswers = new Array(questions.length).fill(null);

// อ้างอิง DOM Elements
const questionText = document.getElementById('question-text');
const scaleButtonsContainer = document.getElementById('scale-buttons');
const stepText = document.getElementById('step-text');
const progressFill = document.getElementById('progress-fill');
const btnPrev = document.getElementById('btn-prev');
const btnNext = document.getElementById('btn-next');
const quizSection = document.getElementById('quiz-section');
const resultSection = document.getElementById('result-section');

// 4. ฟังก์ชันสร้างปุ่มวงกลม (รันครั้งเดียวตอนโหลด)
function initScaleButtons() {
    const scaleValues = [3, 2, 1, 0, -1, -2, -3];
    scaleValues.forEach(val => {
        const btn = document.createElement('button');
        btn.className = `circle-btn size-${val}`;
        btn.dataset.val = val;
        
        btn.onclick = () => {
            userAnswers[currentStep] = val;
            updateScaleSelection();
            btnNext.disabled = false; // ปลดล็อกปุ่มต่อไป
        };
        scaleButtonsContainer.appendChild(btn);
    });
}

// 5. ฟังก์ชันอัปเดตหน้าจอตามข้อปัจจุบัน
function renderStep() {
    // อัปเดตข้อความคำถาม
    questionText.innerText = questions[currentStep];
    
    // อัปเดต Progress Bar
    stepText.innerText = `คำถามที่ ${currentStep + 1} จาก ${questions.length}`;
    progressFill.style.width = `${((currentStep + 1) / questions.length) * 100}%`;

    // จัดการปุ่มย้อนกลับ (ซ่อนในข้อแรก)
    btnPrev.classList.toggle('hidden', currentStep === 0);

    // จัดการปุ่มต่อไป (เปลี่ยนคำในข้อสุดท้าย)
    if (currentStep === questions.length - 1) {
        btnNext.innerText = "ค้นหาตัวตน";
    } else {
        btnNext.innerText = "ต่อไป";
    }

    // ล็อกปุ่มต่อไป ถ้ายังไม่ได้ตอบข้อนี้
    btnNext.disabled = userAnswers[currentStep] === null;

    // ไฮไลต์ปุ่มวงกลมที่เคยเลือกไว้ (ถ้ามี)
    updateScaleSelection();
}

// 6. ฟังก์ชันไฮไลต์สีวงกลม
function updateScaleSelection() {
    const currentVal = userAnswers[currentStep];
    Array.from(scaleButtonsContainer.children).forEach(btn => {
        if (currentVal !== null && parseInt(btn.dataset.val) === currentVal) {
            btn.classList.add('selected');
        } else {
            btn.classList.remove('selected');
        }
    });
}

// 7. จัดการการกดปุ่ม ย้อนกลับ / ต่อไป
btnPrev.onclick = () => {
    if (currentStep > 0) {
        currentStep--;
        renderStep();
    }
};

btnNext.onclick = () => {
    if (currentStep < questions.length - 1) {
        currentStep++;
        renderStep();
    } else {
        calculateResult();
    }
};

// 8. คำนวณและแสดงผลลัพธ์
function calculateResult() {
    const totalScore = userAnswers.reduce((sum, score) => sum + score, 0);
    const hunter = characters.find(c => totalScore >= c.min && totalScore <= c.max) || characters[3]; // Fallback The Fool

    document.getElementById('hunter-name').innerText = hunter.name;
    document.getElementById('hunter-desc').innerText = hunter.desc;
    
    quizSection.classList.add('hidden');
    resultSection.classList.remove('hidden');
}

// 9. เริ่มต้นการเดินทางใหม่
document.getElementById('btn-restart').onclick = () => {
    currentStep = 0;
    userAnswers.fill(null);
    resultSection.classList.add('hidden');
    quizSection.classList.remove('hidden');
    renderStep();
};

// เริ่มรันระบบ
initScaleButtons();
renderStep();