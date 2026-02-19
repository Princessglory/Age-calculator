// Get HTML elements
const birthYearInput = document.getElementById('birthYear');
const birthMonthInput = document.getElementById('birthMonth');
const birthDayInput = document.getElementById('birthDay');
const resultBox = document.getElementById('result');

// Zodiac signs data
const zodiacSigns = [
    { name: "Capricorn", start: [12, 22], end: [1, 19], emoji: "🐐" },
    { name: "Aquarius", start: [1, 20], end: [2, 18], emoji: "🏺" },
    { name: "Pisces", start: [2, 19], end: [3, 20], emoji: "🐟" },
    { name: "Aries", start: [3, 21], end: [4, 19], emoji: "🐏" },
    { name: "Taurus", start: [4, 20], end: [5, 20], emoji: "🐂" },
    { name: "Gemini", start: [5, 21], end: [6, 20], emoji: "👯" },
    { name: "Cancer", start: [6, 21], end: [7, 22], emoji: "🦀" },
    { name: "Leo", start: [7, 23], end: [8, 22], emoji: "🦁" },
    { name: "Virgo", start: [8, 23], end: [9, 22], emoji: "👸" },
    { name: "Libra", start: [9, 23], end: [10, 22], emoji: "⚖️" },
    { name: "Scorpio", start: [10, 23], end: [11, 21], emoji: "🦂" },
    { name: "Sagittarius", start: [11, 22], end: [12, 21], emoji: "🏹" }
];

// Age categories
const ageCategories = [
    { min: 0, max: 2, name: "Baby", emoji: "👶" },
    { min: 3, max: 12, name: "Child", emoji: "🧒" },
    { min: 13, max: 19, name: "Teenager", emoji: "👱" },
    { min: 20, max: 39, name: "Young Adult", emoji: "👨" },
    { min: 40, max: 59, name: "Middle Age", emoji: "👨‍💼" },
    { min: 60, max: 79, name: "Senior", emoji: "👴" },
    { min: 80, max: 999, name: "Elder", emoji: "🧓" }
];

// Function to get zodiac sign
function getZodiacSign(month, day) {
    if (!month || !day) return null;
    
    const m = parseInt(month);
    const d = parseInt(day);
    
    for (let sign of zodiacSigns) {
        const [startMonth, startDay] = sign.start;
        const [endMonth, endDay] = sign.end;
        
        if (startMonth === endMonth) {
            if (m === startMonth && d >= startDay && d <= endDay) {
                return sign;
            }
        } else if (startMonth < endMonth) {
            if ((m === startMonth && d >= startDay) || (m === endMonth && d <= endDay)) {
                return sign;
            }
        } else {
            if ((m === startMonth && d >= startDay) || (m === endMonth && d <= endDay)) {
                return sign;
            }
        }
    }
    return null;
}

// Function to get age category
function getAgeCategory(ageYears) {
    for (let cat of ageCategories) {
        if (ageYears >= cat.min && ageYears <= cat.max) {
            return cat;
        }
    }
    return ageCategories[ageCategories.length - 1];
}

// Function to calculate age
function calculateAge() {
    const birthYear = birthYearInput.value;
    const birthMonth = birthMonthInput.value;
    const birthDay = birthDayInput.value;
    
    const now = new Date();
    const currentYear = now.getFullYear();
    const currentMonth = now.getMonth() + 1;
    const currentDay = now.getDate();
    
    // Check if year is entered (required)
    if (birthYear === '') {
        resultBox.textContent = "Please enter your birth year!";
        return;
    }
    
    const year = parseInt(birthYear);
    
    // Check if valid year
    if (isNaN(year)) {
        resultBox.textContent = "Please enter a valid year!";
        return;
    }
    
    // Check if year is reasonable
    if (year > currentYear) {
        resultBox.textContent = "Birth year cannot be in the future!";
        return;
    }
    
    if (year < 1900) {
        resultBox.textContent = "Please enter a year after 1900!";
        return;
    }
    
    // Calculate age
    let ageYears = currentYear - year;
    let ageMonths = currentMonth - (birthMonth ? parseInt(birthMonth) : 1);
    let ageDays = currentDay - (birthDay ? parseInt(birthDay) : 1);
    
    // Adjust for negative days
    if (ageDays < 0) {
        ageMonths--;
        const prevMonth = new Date(currentYear, currentMonth - 1, 0);
        ageDays += prevMonth.getDate();
    }
    
    // Adjust for negative months
    if (ageMonths < 0) {
        ageYears--;
        ageMonths += 12;
    }
    
    // Calculate total days
    const birthDate = new Date(year, (birthMonth || 1) - 1, birthDay || 1);
    const today = new Date();
    const totalDays = Math.floor((today - birthDate) / (1000 * 60 * 60 * 24));
    const totalWeeks = Math.floor(totalDays / 7);
    
    // Calculate birthday countdown
    let nextBirthday = new Date(currentYear, (birthMonth || 1) - 1, birthDay || 1);
    if (nextBirthday < today) {
        nextBirthday = new Date(currentYear + 1, (birthMonth || 1) - 1, birthDay || 1);
    }
    const daysUntilBirthday = Math.floor((nextBirthday - today) / (1000 * 60 * 60 * 24));
    
    // Get zodiac sign
    const zodiac = getZodiacSign(birthMonth, birthDay);
    
    // Get age category
    const category = getAgeCategory(ageYears);
    
    // Build result message
    let result = `${category.emoji} You are ${ageYears} years old`;
    
    // Add months if provided
    if (birthMonth !== '') {
        if (ageMonths > 0) {
            result += `, ${ageMonths} month${ageMonths > 1 ? 's' : ''}`;
        }
    }
    
    // Add days if provided
    if (birthDay !== '') {
        if (ageDays !== 0) {
            result += `, ${ageDays} day${ageDays !== 1 ? 's' : ''}`;
        }
    }
    
    // Add category
    result += `\n\n📋 Category: ${category.emoji} ${category.name}`;
    
    // Add total days
    result += `\n📅 Total: ${totalDays.toLocaleString()} days (${totalWeeks.toLocaleString()} weeks)`;
    
    // Add birthday countdown
    if (birthMonth !== '' && birthDay !== '') {
        result += `\n🎉 Next birthday: ${daysUntilBirthday} days`;
    }
    
    // Add zodiac sign
    if (zodiac) {
        result += `\n\n⭐ Zodiac: ${zodiac.emoji} ${zodiac.name}`;
    }
    
    resultBox.textContent = result;
}
