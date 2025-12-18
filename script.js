// --- 1. DOM Element References ---
const navHomeBtn = document.getElementById('navHomeBtn');
const navCalendarBtn = document.getElementById('navCalendarBtn');
const navTimetableBtn = document.getElementById('navTimetableBtn');
const navAbsentRecordBtn = document.getElementById('navAbsentRecordBtn'); // NEW: Absent Record Button
const exportDataBtn = document.getElementById('exportDataBtn');
const importFileInput = document.getElementById('importFileInput');
const importDataBtn = document.getElementById('importDataBtn');

const homePage = document.getElementById('home-page');
const dailyRecordPage = document.getElementById('daily-record-page');
const calendarPage = document.getElementById('calendar-page');
const timeTablePage = document.getElementById('time-table-page');
const absentRecordPage = document.getElementById('absent-record-page'); // NEW: Absent Record Page

const startDailyRecordBtn = document.getElementById('startDailyRecordBtn');

// Daily Record Page elements
const collegeOpenMessageBox = document.getElementById('college-open-message-box');
const collegeOpenYesBtn = document.getElementById('collegeOpenYesBtn');
const collegeOpenNoBtn = document.getElementById('collegeOpenNoBtn');

const classSelectionBox = document.getElementById('class-selection-box');
const classCheckboxes = document.querySelectorAll('.class-checkbox');
const selectAllClassesBtn = document.getElementById('selectAllClassesBtn');
const submitAttendedClassesBtn = document.getElementById('submitAttendedClassesBtn');

const dailyWhatHappenedMessageBox = document.getElementById('daily-what-happened-message-box');
const dailyAbsentBtn = document.getElementById('dailyAbsentBtn');
const dailyHolidayBtn = document.getElementById('dailyHolidayBtn');


const suspendedQuestionMessageBox = document.getElementById('suspended-question-message-box');
const suspendedYesBtn = document.getElementById('suspendedYesBtn');
const suspendedNoBtn = document.getElementById('suspendedNoBtn');

const suspendedSelectionBox = document.getElementById('suspended-selection-box');
const suspendedClassCheckboxes = document.querySelectorAll('.suspended-class-checkbox');
const submitSuspendedClassesBtn = document.getElementById('submitSuspendedClassesBtn');

const dailyRecordConfirmation = document.getElementById('daily-record-confirmation');
const returnHomeFromDailyRecordBtn = document.getElementById('returnHomeFromDailyRecordBtn');

// Dashboard elements
const totalCollegeDaysSpan = document.getElementById('totalCollegeDays');
const totalClassesPossibleSpan = document.getElementById('totalClassesPossible');
const classesAttendedCountSpan = document.getElementById('classesAttendedCount');
const attendancePercentageSpan = document.getElementById('attendancePercentage');
const percentageStatusP = document.getElementById('percentageStatus');
const dailyRecordStatusP = document.getElementById('dailyRecordStatus');
const currentDayOrderDisplay = document.getElementById('currentDayOrderDisplay');

// Calendar elements
const prevMonthBtn = document.getElementById('prevMonthBtn');
const nextMonthBtn = document.getElementById('nextMonthBtn');
const currentMonthYearHeader = document.getElementById('currentMonthYear');
const calendarGrid = document.getElementById('calendar-grid');
const calendarDayDetails = document.getElementById('calendar-day-details');
const selectedDayDateSpan = document.getElementById('selectedDayDate');
const detailStatusSpan = document.getElementById('detailStatus');
const detailDayOrderSpan = document.getElementById('detailDayOrder');
const detailAttendedSpan = document.getElementById('detailAttended');
const detailSuspendedSpan = document.getElementById('detailSuspended');

// Alter Record Modal elements
const alterRecordModal = document.getElementById('alterRecordModal');
const closeModalBtn = alterRecordModal.querySelector('.close-modal-btn');
const alterationView = document.getElementById('alterationView');
const passwordView = document.getElementById('passwordView');
const modalDateDisplay = document.getElementById('modalDateDisplay');

const alterClassCheckboxes = document.querySelectorAll('.alter-class-checkbox');
const alterSuspendedCheckboxes = document.querySelectorAll('.alter-suspended-checkbox');
const confirmAlterationBtn = document.getElementById('confirmAlterationBtn');
const cancelAlterationBtn = document.getElementById('cancelAlterationBtn');

const alterWhatHappenedMessageBox = document.getElementById('alter-what-happened-message-box');
const alterWhatHappenedDateDisplay = document.getElementById('alterWhatHappenedDateDisplay');
const alterAbsentBtn = document.getElementById('alterAbsentBtn');
const alterHolidayBtn = document.getElementById('alterHolidayBtn');


const alterPasswordInput = document.getElementById('alterPasswordInput');
const passwordWarning = document.getElementById('passwordWarning');
const submitAlterPasswordBtn = document.getElementById('submitAlterPasswordBtn');
const cancelPasswordBtn = document.getElementById('cancelPasswordBtn');

// For displaying current date on home page
const currentDateDisplay = document.getElementById('currentDateDisplay');

// NEW: Absent Record Page elements
const absentRecordsList = document.getElementById('absentRecordsList');
const noRecordsMessage = absentRecordsList.querySelector('.no-records-message');


// --- 2. Global Variables & Data Storage ---
// status can be: 'recorded', 'holiday', 'no_record', 'absent'
let attendanceRecords = []; // Stores objects like { date: 'YYYY-MM-DD', collegeOpen: true, classesAttended: ['class1', 'class3'], classesSuspended: [], totalClassesDay: 5, classesAttendedDay: 2, status: 'recorded', dayOrder: 1 }
const CLASSES_PER_DAY = 5;
const ALL_CLASSES = ['class1', 'class2', 'class3', 'class4', 'class5']; // NEW: All possible class names
const ATTENDANCE_THRESHOLD = 0.75; // 75%
const FINE_THRESHOLD = 0.70;    // 70%
const CORRECT_PASSWORD = 'Rsn07';

const DAY_ORDER_START_DATE = new Date('2025-06-16T00:00:00'); // June 16, 2025 - Day Order 1

let currentYear, currentMonth; // For calendar
let currentDateToAlter = ''; // Stores the date of the record currently being altered
let originalRecordData = null; // Stores a copy of the record before alteration

// Object to store current day's record before saving
let todayRecord = {
    date: '',
    collegeOpen: false,
    classesAttended: [],
    classesSuspended: [],
    totalClassesDay: 0,
    classesAttendedDay: 0,
    status: 'pending', // 'pending', 'recorded', 'holiday', 'absent'
    dayOrder: 0 // Will be calculated
};

// --- 3. Utility Functions ---
function getFormattedDate(date) {
    const year = date.getFullYear();
    const month = String(date.getMonth() + 1).padStart(2, '0');
    const day = String(date.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
}

function showPage(pageToShow) {
    const pages = document.querySelectorAll('.page');
    pages.forEach(page => {
        page.classList.remove('active-page');
        page.classList.add('hidden-page');
    });
    pageToShow.classList.remove('hidden-page');
    pageToShow.classList.add('active-page');
}

function showSection(sectionToShow, parentContainer = null) {
    // Hide all sections in the current daily record flow
    const sections = [
        collegeOpenMessageBox,
        classSelectionBox,
        dailyWhatHappenedMessageBox,
        suspendedQuestionMessageBox,
        suspendedSelectionBox,
        dailyRecordConfirmation
    ];
    sections.forEach(section => {
        section.classList.remove('active-box'); // for message boxes
        section.classList.remove('active-section'); // for form sections
        section.classList.add('hidden-section');
    });

    if (sectionToShow) { // Only show if a section is provided
        sectionToShow.classList.remove('hidden-section');
        // Determine which class to add based on the element type
        if (sectionToShow.classList.contains('message-box')) {
            sectionToShow.classList.add('active-box');
        } else {
            sectionToShow.classList.add('active-section');
        }
    }
}

// Function to display the current date on the home page
function updateCurrentDateDisplay() {
    const today = new Date();
    const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
    currentDateDisplay.textContent = `Today is ${today.toLocaleDateString('en-US', options)}`;
}

// --- Day Order Calculation Logic ---
function calculateDayOrder(targetDateString) {
    let dayOrderCounter = 0;
    let currentDate = new Date(DAY_ORDER_START_DATE);
    const targetDate = new Date(targetDateString);

    if (targetDate < DAY_ORDER_START_DATE) {
        return 0;
    }

    while (currentDate <= targetDate) {
        const formattedDate = getFormattedDate(currentDate);
        const record = getRecordForDate(formattedDate);

        const isSunday = currentDate.getDay() === 0; // Sunday is 0

        // Determine if this day should advance the day order counter
        let shouldAdvanceDayOrder = false;

        if (isSunday) {
            shouldAdvanceDayOrder = false; // Sundays never advance day order
        } else if (record) {
            // If a record exists, it advances if college was open (recorded or absent) and not a holiday
            shouldAdvanceDayOrder = record.collegeOpen && (record.status === 'recorded' || record.status === 'absent');
        } else {
            // If no record exists for a past/current weekday, assume it was a regular working day
            // and thus advances the day order.
            // This handles cases where a day was simply not recorded but college was open.
            if (currentDate <= new Date()) { // Only consider past/current days for this assumption
                shouldAdvanceDayOrder = true;
            }
        }

        if (shouldAdvanceDayOrder) {
            dayOrderCounter++;
        }
        currentDate.setDate(currentDate.getDate() + 1); // Move to the next day
    }
    return dayOrderCounter > 0 ? ((dayOrderCounter - 1) % 6) + 1 : 0;
}


// --- Notification System Functions ---

function requestNotificationPermission() {
    if (!("Notification" in window)) {
        console.log("This browser does not support desktop notification.");
        return;
    }

    if (Notification.permission === "default") {
        Notification.requestPermission().then(permission => {
            if (permission === "granted") {
                console.log("Notification permission granted.");
                scheduleDailyAttendanceReminder();
            } else {
                console.warn("Notification permission denied by the user.");
                alert("Notification permission was denied. You won't receive daily attendance reminders.");
            }
        });
    } else if (Notification.permission === "granted") {
        console.log("Notification permission already granted.");
        scheduleDailyAttendanceReminder();
    } else {
        console.warn("Notification permission blocked. Please enable it in browser settings.");
        alert("Notification permission is blocked. Please enable it in your browser settings to receive daily attendance reminders.");
    }
}

function displayAttendanceNotification() {
    if (Notification.permission === "granted") {
        new Notification("Attendance Tracker", {
            body: "It's 9:00 PM! Time to record your daily attendance.",
        });
        console.log("Daily attendance reminder notification displayed.");
    }
}

function scheduleDailyAttendanceReminder() {
    const now = new Date();
    let notificationTime = new Date(now.getFullYear(), now.getMonth(), now.getDate(), 21, 0, 0);

    if (now.getTime() > notificationTime.getTime()) {
        notificationTime.setDate(notificationTime.getDate() + 1);
        console.log("Current time is past 9 PM. Scheduling reminder for tomorrow.");
    }

    const timeUntilNotification = notificationTime.getTime() - now.getTime();

    const todayDateString = getFormattedDate(new Date());
    const lastNotifiedDate = localStorage.getItem('attendance_notification_last_sent');

    if (timeUntilNotification > 0 && lastNotifiedDate !== todayDateString) {
        console.log(`Scheduling daily attendance reminder for: ${notificationTime.toLocaleString()}`);
        setTimeout(() => {
            displayAttendanceNotification();
            localStorage.setItem('attendance_notification_last_sent', todayDateString);
        }, timeUntilNotification);
    } else if (lastNotifiedDate === todayDateString) {
        console.log("Daily attendance reminder already sent or scheduled for today.");
    } else {
        console.log("No daily reminder scheduled for today (it's past 9 PM and not sent). Will try again tomorrow if page is loaded.");
    }
}


// --- 4. Attendance Data Management ---
function loadAttendanceData() {
    const data = localStorage.getItem('attendanceRecords');
    if (data) {
        attendanceRecords = JSON.parse(data);
    }
}

function saveAttendanceData() {
    localStorage.setItem('attendanceRecords', JSON.stringify(attendanceRecords));
    updateDashboard(); // Update dashboard every time data is saved
    generateCalendar(currentYear, currentMonth); // Refresh calendar
}

function getRecordForDate(date) {
    return attendanceRecords.find(record => record.date === date);
}

// --- Export Data Function ---
function exportData() {
    const data = localStorage.getItem('attendanceRecords');
    if (!data || attendanceRecords.length === 0) {
        alert("No attendance data to export yet!");
        return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    const headers = ["Date", "College Open", "Classes Attended", "Classes Suspended", "Total Classes Day", "Classes Attended Day", "Status", "Day Order"];
    csvContent += headers.join(",") + "\r\n";

    attendanceRecords.forEach(record => {
        const row = [
            record.date,
            record.collegeOpen ? "Yes" : "No",
            record.classesAttended.join(";"),
            record.classesSuspended.join(";"),
            record.totalClassesDay,
            record.classesAttendedDay,
            record.status,
            record.dayOrder || 0
        ];
        const escapedRow = row.map(item => {
            if (typeof item === 'string' && item.includes(',')) {
                return `"${item.replace(/"/g, '""')}"`;
            }
            return item;
        });
        csvContent += escapedRow.join(",") + "\r\n";
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", "attendance_data.csv");
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    alert("Attendance data exported as attendance_data.csv!");
}

// --- Import Data Functions ---
function importData(event) {
    const file = event.target.files[0];
    if (!file) {
        return;
    }

    if (file.type && file.type !== 'text/csv' && !file.name.endsWith('.csv')) {
        alert("Please select a valid CSV file.");
        return;
    }

    const reader = new FileReader();
    reader.onload = function(e) {
        const csvContent = e.target.result;
        try {
            const importedRecords = parseCSVToAttendanceRecords(csvContent);
            if (importedRecords.length === 0) {
                alert("The imported CSV file contains no valid attendance records.");
                return;
            }

            if (confirm("Importing new data will REPLACE all existing attendance records. Do you want to proceed?")) {
                attendanceRecords = importedRecords;
                saveAttendanceData();
                alert("Attendance data imported successfully!");
            } else {
                alert("Import cancelled.");
            }
        } catch (error) {
            console.error("Error importing data:", error);
            alert(`Error importing data: ${error.message}. Please ensure it's a valid CSV file in the correct format (exported from this app).`);
        } finally {
            event.target.value = '';
        }
    };
    reader.onerror = function(e) {
        console.error("FileReader error:", e);
        alert("Failed to read file. Please try again.");
    };
    reader.readAsText(file);
}

function parseCSVToAttendanceRecords(csvString) {
    const lines = csvString.split('\n').map(line => line.trim()).filter(line => line !== '');

    if (lines.length < 2) {
        throw new Error("CSV file is empty or too short. Expected headers + data.");
    }

    const headers = lines[0].split(',').map(header => header.trim().replace(/^"|"$/g, ''));
    const expectedHeaders = ["Date", "College Open", "Classes Attended", "Classes Suspended", "Total Classes Day", "Classes Attended Day", "Status", "Day Order"];

    if (headers.length !== expectedHeaders.length || !expectedHeaders.every((val, i) => val === headers[i])) {
        console.error("CSV Headers found:", headers);
        console.error("Expected Headers:", expectedHeaders);
        throw new Error("CSV headers do not match the expected format. Please use a file exported from this app.");
    }

    const records = [];
    for (let i = 1; i < lines.length; i++) {
        const values = parseCSVLine(lines[i]);
        
        if (values.length !== expectedHeaders.length) {
            console.warn(`Skipping malformed row ${i+1} (column count mismatch): ${lines[i]}`);
            continue;
        }

        const record = {
            date: values[0],
            collegeOpen: values[1].toLowerCase() === 'yes',
            classesAttended: values[2].split(';').filter(c => c !== ''),
            classesSuspended: values[3].split(';').filter(c => c !== ''),
            totalClassesDay: parseInt(values[4], 10),
            classesAttendedDay: parseInt(values[5], 10),
            status: values[6],
            dayOrder: parseInt(values[7], 10) || 0
        };

        if (isNaN(record.totalClassesDay) || isNaN(record.classesAttendedDay) || !/^\d{4}-\d{2}-\d{2}$/.test(record.date) || isNaN(record.dayOrder)) {
             console.warn(`Skipping row ${i+1} due to invalid numeric data, date format, or day order: ${lines[i]}`);
             continue;
        }

        records.push(record);
    }
    return records;
}

function parseCSVLine(line) {
    const result = [];
    let inQuote = false;
    let currentField = '';
    for (let i = 0; i < line.length; i++) {
        const char = line[i];
        if (char === '"') {
            if (inQuote && i + 1 < line.length && line[i+1] === '"') {
                currentField += '"';
                i++;
            } else {
                inQuote = !inQuote;
            }
        } else if (char === ',' && !inQuote) {
            result.push(currentField.trim());
            currentField = '';
        } else {
            currentField += char;
        }
    }
    result.push(currentField.trim());
    return result.map(field => field.replace(/^"|"$/g, ''));
}


// --- 5. Home Page Logic & Dashboard ---
function updateDashboard() {
    let totalCollegeDays = 0;
    let totalClassesPossible = 0;
    let classesAttended = 0;

    attendanceRecords.forEach(record => {
        if (record.collegeOpen && (record.status === 'recorded' || record.status === 'absent')) {
            totalCollegeDays++;
            totalClassesPossible += record.totalClassesDay;
            classesAttended += record.classesAttendedDay;
        }
    });

    const percentage = totalClassesPossible > 0 ? (classesAttended / totalClassesPossible) * 100 : 0;

    totalCollegeDaysSpan.textContent = totalCollegeDays;
    totalClassesPossibleSpan.textContent = totalClassesPossible;
    classesAttendedCountSpan.textContent = classesAttended;
    attendancePercentageSpan.textContent = `${percentage.toFixed(2)}%`;

    percentageStatusP.style.backgroundColor = '';
    percentageStatusP.style.color = '';

    if (percentage >= ATTENDANCE_THRESHOLD * 100) {
        percentageStatusP.textContent = "Great! You're above 75% attendance.";
        percentageStatusP.style.backgroundColor = '#d4edda';
        percentageStatusP.style.color = '#155724';
    } else if (percentage >= FINE_THRESHOLD * 100 && percentage < ATTENDANCE_THRESHOLD * 100) {
        percentageStatusP.textContent = "Warning! Your attendance is between 70-74%. Fine applicable.";
        percentageStatusP.style.backgroundColor = '#fff3cd';
        percentageStatusP.style.color = '#856404';
    } else {
        percentageStatusP.textContent = "Critical! Your attendance is below 70%. Cannot write exams.";
        percentageStatusP.style.backgroundColor = '#f8d7da';
        percentageStatusP.style.color = '#721c24';
    }

    const today = getFormattedDate(new Date());
    const recordToday = getRecordForDate(today);

    // Update Today's Day Order Display
    const todayDayOrder = calculateDayOrder(today);
    currentDayOrderDisplay.textContent = todayDayOrder > 0 ? `Today's Day Order: Day ${todayDayOrder}` : `Today's Day Order: N/A`;


    if (recordToday && (recordToday.status === 'recorded' || recordToday.status === 'absent')) {
        dailyRecordStatusP.textContent = "You've already submitted today's attendance.";
        dailyRecordStatusP.style.color = '#007bff';
        startDailyRecordBtn.disabled = true;
        startDailyRecordBtn.textContent = 'Attendance Recorded';
    } else if (recordToday && recordToday.status === 'holiday') {
        dailyRecordStatusP.textContent = "Today was marked as a holiday.";
        dailyRecordStatusP.style.color = '#6c757d';
        startDailyRecordBtn.disabled = true;
        startDailyRecordBtn.textContent = 'Holiday Marked';
    }
    else {
        dailyRecordStatusP.textContent = "";
        dailyRecordStatusP.style.color = '';
        startDailyRecordBtn.disabled = false;
        startDailyRecordBtn.textContent = 'Start Daily Record';
    }
}

// --- 6. Daily Record Page Logic ---

function resetDailyRecordForm() {
    classCheckboxes.forEach(checkbox => checkbox.checked = false);
    suspendedClassCheckboxes.forEach(checkbox => checkbox.checked = false);

    todayRecord = {
        date: '',
        collegeOpen: false,
        classesAttended: [],
        classesSuspended: [],
        totalClassesDay: 0,
        classesAttendedDay: 0,
        status: 'pending',
        dayOrder: 0
    };
}

startDailyRecordBtn.addEventListener('click', () => {
    const today = getFormattedDate(new Date());
    const existingRecord = getRecordForDate(today);

    if (existingRecord && (existingRecord.status === 'recorded' || existingRecord.status === 'absent' || existingRecord.status === 'holiday')) {
        alert("You have already recorded attendance for today!");
        showPage(homePage);
        return;
    }

    resetDailyRecordForm();
    todayRecord.date = today;
    todayRecord.dayOrder = calculateDayOrder(today);
    showPage(dailyRecordPage);
    showSection(collegeOpenMessageBox);
});

collegeOpenYesBtn.addEventListener('click', () => {
    todayRecord.collegeOpen = true;
    showSection(classSelectionBox);
});

collegeOpenNoBtn.addEventListener('click', () => {
    todayRecord.collegeOpen = false;
    todayRecord.totalClassesDay = 0;
    todayRecord.classesAttendedDay = 0;
    todayRecord.classesAttended = [];
    todayRecord.classesSuspended = [];
    todayRecord.status = 'holiday';

    const tempRecord = { ...todayRecord };

    updateOrAddRecordForDayOrderCalc(tempRecord); // This is needed to ensure the holiday is recorded before calculating day order for next days

    finalizeDailyRecord(tempRecord);
});

selectAllClassesBtn.addEventListener('click', () => {
    classCheckboxes.forEach(checkbox => checkbox.checked = true);
});

submitAttendedClassesBtn.addEventListener('click', () => {
    todayRecord.classesAttended = [];
    classCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            todayRecord.classesAttended.push(checkbox.value);
        }
    });
    todayRecord.classesAttendedDay = todayRecord.classesAttended.length;
    
    todayRecord.totalClassesDay = CLASSES_PER_DAY;

    if (todayRecord.classesAttended.length === 0) {
        showSection(dailyWhatHappenedMessageBox);
    } else {
        todayRecord.status = 'recorded';
        showSection(suspendedQuestionMessageBox);
    }
});

dailyAbsentBtn.addEventListener('click', () => {
    todayRecord.collegeOpen = true;
    todayRecord.classesAttended = [];
    todayRecord.classesAttendedDay = 0;
    todayRecord.classesSuspended = [];
    todayRecord.totalClassesDay = CLASSES_PER_DAY;
    todayRecord.status = 'absent';
    finalizeDailyRecord(todayRecord);
});

dailyHolidayBtn.addEventListener('click', () => {
    todayRecord.collegeOpen = false;
    todayRecord.classesAttended = [];
    todayRecord.classesAttendedDay = 0;
    todayRecord.classesSuspended = [];
    todayRecord.totalClassesDay = 0;
    todayRecord.status = 'holiday';
    finalizeDailyRecord(todayRecord);
});


suspendedYesBtn.addEventListener('click', () => {
    showSection(suspendedSelectionBox);
});

suspendedNoBtn.addEventListener('click', () => {
    todayRecord.classesSuspended = [];
    finalizeDailyRecord(todayRecord);
});

submitSuspendedClassesBtn.addEventListener('click', () => {
    todayRecord.classesSuspended = [];
    suspendedClassCheckboxes.forEach(checkbox => {
        if (checkbox.checked) {
            todayRecord.classesSuspended.push(checkbox.value);
        }
    });
    finalizeDailyRecord(todayRecord);
});

function finalizeDailyRecord(record) {
    if (record.collegeOpen) {
        if (record.status === 'recorded') {
            record.totalClassesDay = CLASSES_PER_DAY - record.classesSuspended.length;
        } else if (record.status === 'absent') {
            record.totalClassesDay = CLASSES_PER_DAY; // Even if absent, total possible classes are still 5 if college was open
            record.classesSuspended = []; // Suspended classes don't apply if the user was absent for the whole day
        }
    } else { // It's a holiday
        record.totalClassesDay = 0;
        record.classesAttendedDay = 0;
        record.classesAttended = [];
        record.classesSuspended = [];
    }
    
    updateOrAddRecordAndSave(record);
    showSection(dailyRecordConfirmation);
}

function updateOrAddRecordForDayOrderCalc(record) {
    const existingIndex = attendanceRecords.findIndex(r => r.date === record.date);
    if (existingIndex > -1) {
        attendanceRecords[existingIndex] = record;
    } else {
        attendanceRecords.push(record);
    }
}

returnHomeFromDailyRecordBtn.addEventListener('click', () => {
    showPage(homePage);
    resetDailyRecordForm();
});


// --- 7. Calendar Page Logic ---
function generateCalendar(year, month) {
    currentYear = year;
    currentMonth = month;
    calendarGrid.innerHTML = '';
    calendarDayDetails.classList.add('hidden-details');

    const firstDay = new Date(year, month, 1);
    const lastDay = new Date(year, month + 1, 0);
    const daysInMonth = lastDay.getDate();
    const firstDayIndex = firstDay.getDay();

    currentMonthYearHeader.textContent = new Date(year, month).toLocaleString('en-US', { month: 'long', year: 'numeric' });

    for (let i = 0; i < firstDayIndex; i++) {
        const emptyDiv = document.createElement('div');
        emptyDiv.classList.add('calendar-day', 'other-month');
        calendarGrid.appendChild(emptyDiv);
    }

    for (let day = 1; day <= daysInMonth; day++) {
        const date = new Date(year, month, day);
        const formattedDate = getFormattedDate(date);
        const record = getRecordForDate(formattedDate);
        
        const dayDiv = document.createElement('div');
        dayDiv.classList.add('calendar-day');
        dayDiv.innerHTML = `<span class="day-number">${day}</span><div class="day-order-calendar"></div><div class="day-info"></div>`;

        if (formattedDate === getFormattedDate(new Date())) {
            dayDiv.classList.add('current-day');
        }

        const dayOrderSpan = dayDiv.querySelector('.day-order-calendar');
        const dayInfoSpan = dayDiv.querySelector('.day-info');

        // Determine if day order should be displayed
        const isHoliday = record && record.status === 'holiday';
        const isSunday = date.getDay() === 0; // Sunday

        if (!isHoliday && !isSunday) { // Only display day order if it's not a holiday and not a Sunday
            const dayOrder = calculateDayOrder(formattedDate);
            if (dayOrder > 0) {
                dayOrderSpan.textContent = `Day ${dayOrder}`;
            } else {
                dayOrderSpan.textContent = ''; // Should not happen for working days within the range if calculation is correct
            }
        } else {
            dayOrderSpan.textContent = ''; // No day order for holidays or Sundays
        }

        if (record) {
            if (record.status === 'holiday') {
                dayInfoSpan.textContent = 'Holiday';
                dayDiv.classList.add('holiday');
            } else if (record.status === 'recorded') {
                const attendedCount = record.classesAttendedDay;
                const totalPossible = record.totalClassesDay;
                dayInfoSpan.textContent = `Att: ${attendedCount}/${totalPossible}`;
                dayDiv.classList.add('attended');
            } else if (record.status === 'absent') {
                dayInfoSpan.textContent = 'Absent';
                dayDiv.classList.add('absent');
            }
        } else {
            dayInfoSpan.textContent = 'No Record';
        }

        dayDiv.addEventListener('click', () => {
            if (formattedDate <= getFormattedDate(new Date())) {
                openAlterRecordModal(record, formattedDate);
            } else {
                alert("Cannot alter a future date without a record. Please use 'Start Daily Record' for current day entries.");
            }
        });

        calendarGrid.appendChild(dayDiv);
    }
}

prevMonthBtn.addEventListener('click', () => {
    currentMonth--;
    if (currentMonth < 0) {
        currentMonth = 11;
        currentYear--;
    }
    generateCalendar(currentYear, currentMonth);
});

nextMonthBtn.addEventListener('click', () => {
    currentMonth++;
    if (currentMonth > 11) {
        currentMonth = 0;
        currentYear++;
    }
    generateCalendar(currentYear, currentMonth);
});

// --- Alter Record Modal Logic ---

function openAlterRecordModal(record, dateString) {
    modalDateDisplay.textContent = dateString;
    alterWhatHappenedDateDisplay.textContent = dateString;
    currentDateToAlter = dateString;
    originalRecordData = record ? JSON.parse(JSON.stringify(record)) : null;

    alterPasswordInput.value = '';
    passwordWarning.textContent = '';
    passwordWarning.style.display = 'none';

    alterClassCheckboxes.forEach(checkbox => checkbox.checked = false);
    alterSuspendedCheckboxes.forEach(checkbox => checkbox.checked = false);

    if (record && (record.status === 'recorded' || record.status === 'absent')) {
        record.classesAttended.forEach(className => {
            const checkbox = document.querySelector(`.alter-class-checkbox[value="${className}"]`);
            if (checkbox) checkbox.checked = true;
        });
        record.classesSuspended.forEach(className => {
            const checkbox = document.querySelector(`.alter-suspended-checkbox[value="${className}"]`);
            if (checkbox) checkbox.checked = true;
        });
    }

    showModalPage(alterationView);
    alterRecordModal.classList.add('visible');
}

function closeAlterRecordModal() {
    alterRecordModal.classList.remove('visible');
    setTimeout(() => {
        alterationView.classList.remove('active-modal-page');
        alterationView.classList.add('hidden-modal-page');
        alterWhatHappenedMessageBox.classList.remove('active-modal-page');
        alterWhatHappenedMessageBox.classList.add('hidden-modal-page');
        passwordView.classList.remove('active-modal-page');
        passwordView.classList.add('hidden-modal-page');
        passwordWarning.textContent = '';
        passwordWarning.style.display = 'none';
        alterPasswordInput.value = '';
    }, 300);
}

function showModalPage(pageToShow) {
    const pages = document.querySelectorAll('.modal-page');
    pages.forEach(page => {
        page.classList.remove('active-modal-page');
        page.classList.add('hidden-modal-page');
    });
    pageToShow.classList.remove('hidden-modal-page');
    pageToShow.classList.add('active-modal-page');
}

closeModalBtn.addEventListener('click', closeAlterRecordModal);
cancelAlterationBtn.addEventListener('click', closeAlterRecordModal);
cancelPasswordBtn.addEventListener('click', closeAlterRecordModal);

alterAbsentBtn.addEventListener('click', () => {
    let recordToUpdate = getRecordForDate(currentDateToAlter) || { date: currentDateToAlter };
    recordToUpdate.collegeOpen = true;
    recordToUpdate.classesAttended = [];
    recordToUpdate.classesSuspended = [];
    recordToUpdate.classesAttendedDay = 0;
    recordToUpdate.totalClassesDay = CLASSES_PER_DAY; // College was open, so total possible classes are 5
    recordToUpdate.status = 'absent';
    // Day order for an altered absent day will be recalculated in recalculateAllDayOrders
    // No need to set it here as it will be part of the global re-calculation based on status

    tempAlterationData = recordToUpdate;
    showModalPage(passwordView);
});

alterHolidayBtn.addEventListener('click', () => {
    let recordToUpdate = getRecordForDate(currentDateToAlter) || { date: currentDateToAlter };
    recordToUpdate.collegeOpen = false;
    recordToUpdate.classesAttended = [];
    recordToUpdate.classesSuspended = [];
    recordToUpdate.classesAttendedDay = 0;
    recordToUpdate.totalClassesDay = 0;
    recordToUpdate.status = 'holiday';
    // Day order for an altered holiday will be recalculated in recalculateAllDayOrders
    // No need to set it here as it will be part of the global re-calculation based on status

    tempAlterationData = recordToUpdate;
    showModalPage(passwordView);
});

let tempAlterationData = null;

confirmAlterationBtn.addEventListener('click', () => {
    const newAttended = Array.from(alterClassCheckboxes)
                            .filter(cb => cb.checked)
                            .map(cb => cb.value);
    const newSuspended = Array.from(alterSuspendedCheckboxes)
                              .filter(cb => cb.checked)
                              .map(cb => cb.value);

    let hasChanges = false;
    let oldAttended = [];
    let oldSuspended = [];
    let oldStatus = '';

    if (originalRecordData) {
        oldStatus = originalRecordData.status;
        if (oldStatus === 'recorded' || oldStatus === 'absent') {
            oldAttended = originalRecordData.classesAttended || [];
            oldSuspended = originalRecordData.classesSuspended || [];
        }
    }

    if (newAttended.length !== oldAttended.length || newAttended.some(c => !oldAttended.includes(c)) || oldAttended.some(c => !newAttended.includes(c))) {
        hasChanges = true;
    }
    if (newSuspended.length !== oldSuspended.length || newSuspended.some(c => !oldSuspended.includes(c)) || oldSuspended.some(c => !newSuspended.includes(c))) {
        hasChanges = true;
    }

    if ((oldStatus === 'holiday' || oldStatus === 'absent') && (newAttended.length > 0 || newSuspended.length > 0)) {
        hasChanges = true;
    }

    if (newAttended.length === 0 && newSuspended.length === 0) {
        if (originalRecordData && originalRecordData.status === 'holiday') {
            alert("No changes detected. Returning to calendar.");
            closeAlterRecordModal();
            return;
        }
        showModalPage(alterWhatHappenedMessageBox);
        return;
    }

    if (!hasChanges) {
        alert("No changes detected. Returning to calendar.");
        closeAlterRecordModal();
        return;
    }

    let recordToUpdate = getRecordForDate(currentDateToAlter) || { date: currentDateToAlter };
    recordToUpdate.classesAttended = newAttended;
    recordToUpdate.classesSuspended = newSuspended;
    recordToUpdate.classesAttendedDay = newAttended.length;
    recordToUpdate.collegeOpen = true; // If classes are attended/suspended, college must have been open
    recordToUpdate.totalClassesDay = CLASSES_PER_DAY - newSuspended.length;
    recordToUpdate.status = 'recorded';
    // Day order for an altered recorded day will be recalculated in recalculateAllDayOrders
    // No need to set it here as it will be part of the global re-calculation based on status

    tempAlterationData = recordToUpdate;
    showModalPage(passwordView);
});


submitAlterPasswordBtn.addEventListener('click', () => {
    const enteredPassword = alterPasswordInput.value;
    if (enteredPassword === CORRECT_PASSWORD) {
        if (tempAlterationData) {
            updateOrAddRecordAndSave(tempAlterationData);
            alert("Attendance record updated successfully!");
        } else {
            alert("Error: No data to save. Please try again.");
        }
        closeAlterRecordModal();
        tempAlterationData = null;
    } else {
        passwordWarning.textContent = "Incorrect password. Please try again.";
        passwordWarning.style.display = 'block';
        alterPasswordInput.value = '';
    }
});

function updateOrAddRecordAndSave(record) {
    const existingIndex = attendanceRecords.findIndex(r => r.date === record.date);
    if (existingIndex > -1) {
        attendanceRecords[existingIndex] = record;
    } else {
        attendanceRecords.push(record);
    }
    recalculateAllDayOrders(); // Recalculate all day orders after any record change
    saveAttendanceData();
}

function recalculateAllDayOrders() {
    attendanceRecords.sort((a, b) => new Date(a.date) - new Date(b.date));

    // Create a map for quick lookup of records by date
    const recordMap = new Map(attendanceRecords.map(rec => [rec.date, rec]));

    let currentDayOrderCumulativeCounter = 0;
    let currentDateIterator = new Date(DAY_ORDER_START_DATE);
    const latestDateInRecords = attendanceRecords.length > 0 ? 
        new Date(attendanceRecords[attendanceRecords.length - 1].date) : 
        new Date(DAY_ORDER_START_DATE);

    // Ensure the loop goes at least up to today if no records exist after DAY_ORDER_START_DATE
    const today = new Date();
    const endDate = new Date(Math.max(latestDateInRecords.getTime(), today.getTime()));


    while (currentDateIterator <= endDate) {
        const formattedDate = getFormattedDate(currentDateIterator);
        const record = recordMap.get(formattedDate);
        const dayOfWeek = currentDateIterator.getDay(); // 0 for Sunday, 1 for Monday, etc.

        let shouldAdvanceDayOrder = false;

        if (dayOfWeek === 0) { // Sunday
            shouldAdvanceDayOrder = false;
        } else if (record) {
            // If there's a record, advance if college was open (recorded or absent) and not a holiday
            shouldAdvanceDayOrder = record.collegeOpen && (record.status === 'recorded' || record.status === 'absent');
        } else {
            // If no record, and it's a weekday, assume it was a college working day for day order calculation
            // This ensures day order continues even if a day was simply not recorded.
            // Only make this assumption for days up to and including today.
            if (currentDateIterator <= today) {
                shouldAdvanceDayOrder = true; 
            }
        }

        if (shouldAdvanceDayOrder) {
            currentDayOrderCumulativeCounter++;
        }
        
        // Update the day order for the current date's record if it exists in the main array
        const existingRecordIndex = attendanceRecords.findIndex(r => r.date === formattedDate);
        if (existingRecordIndex > -1) {
            attendanceRecords[existingRecordIndex].dayOrder = currentDayOrderCumulativeCounter > 0 ? ((currentDayOrderCumulativeCounter - 1) % 6) + 1 : 0;
        }
        // If there's no record but shouldAdvanceDayOrder is true, we don't create a new record here.
        // The `calculateDayOrder` function used for individual dates will handle the cumulative count.

        currentDateIterator.setDate(currentDateIterator.getDate() + 1);
    }
}


alterPasswordInput.addEventListener('input', () => {
    passwordWarning.style.display = 'none';
});

// NEW: Function to display absent records
function displayAbsentRecords() {
    absentRecordsList.innerHTML = ''; // Clear previous entries
    const absentDays = attendanceRecords.filter(record => {
        // A record counts as an absent record if:
        // 1. Its status is explicitly 'absent' (whole day)
        // 2. Or, college was open, status is 'recorded', but classes attended are less than total possible
        return record.status === 'absent' ||
               (record.collegeOpen && record.status === 'recorded' && record.classesAttended.length < record.totalClassesDay);
    }).sort((a, b) => new Date(a.date) - new Date(b.date)); // Sort by date ascending

    if (absentDays.length === 0) {
        noRecordsMessage.style.display = 'block';
        return;
    } else {
        noRecordsMessage.style.display = 'none';
    }

    absentDays.forEach(record => {
        const itemDiv = document.createElement('div');
        itemDiv.classList.add('absent-record-item');

        const dateSpan = document.createElement('span');
        dateSpan.classList.add('absent-date');
        const displayDate = new Date(record.date).toLocaleDateString('en-US', { year: 'numeric', month: 'short', day: 'numeric' });
        dateSpan.textContent = displayDate;

        const detailsSpan = document.createElement('span');
        detailsSpan.classList.add('absent-details');

        if (record.status === 'absent') {
            detailsSpan.textContent = '(Whole Day Absent)';
            itemDiv.classList.add('full-day');
        } else { // status is 'recorded' but partial absence
            // Find which classes were missed
            const missedClasses = ALL_CLASSES.filter(className => !record.classesAttended.includes(className));
            if (missedClasses.length > 0) {
                // Format "class1" to "Class 1" for display
                detailsSpan.textContent = `Missed: ${missedClasses.map(c => `Class ${c.replace('class', '')}`).join(', ')}`;
            } else {
                detailsSpan.textContent = 'No missed classes (data inconsistency)'; 
            }
        }

        itemDiv.appendChild(dateSpan);
        itemDiv.appendChild(detailsSpan);
        absentRecordsList.appendChild(itemDiv);
    });
}


// --- 8. Navigation Event Listeners ---
navHomeBtn.addEventListener('click', () => {
    showPage(homePage);
    updateDashboard();
    updateCurrentDateDisplay();
    scheduleDailyAttendanceReminder();
});
navCalendarBtn.addEventListener('click', () => {
    showPage(calendarPage);
    if (!currentYear || !currentMonth) {
        const today = new Date();
        currentYear = today.getFullYear();
        currentMonth = today.getMonth();
    }
    generateCalendar(currentYear, currentMonth);
});
navTimetableBtn.addEventListener('click', () => {
    showPage(timeTablePage);
});
// NEW: Absent Record Navigation
navAbsentRecordBtn.addEventListener('click', () => {
    showPage(absentRecordPage);
    displayAbsentRecords(); // Call the function to populate the list when the page is opened
});


exportDataBtn.addEventListener('click', exportData);
importDataBtn.addEventListener('click', () => {
    importFileInput.click();
});
importFileInput.addEventListener('change', importData);

// --- Initial Load ---
document.addEventListener('DOMContentLoaded', () => {
    loadAttendanceData();
    recalculateAllDayOrders(); // Ensure day orders are correct on load
    showPage(homePage);
    updateDashboard();
    updateCurrentDateDisplay();

    requestNotificationPermission();

    const today = new Date();
    currentYear = today.getFullYear();
    currentMonth = today.getMonth();
    generateCalendar(currentYear, currentMonth);
});
