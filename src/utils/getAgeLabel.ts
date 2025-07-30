export const getAgeWithLabel = (birthDateStr: string) => {
  const [day, month, year] = birthDateStr.split('.').map(Number);
  const birthDate = new Date(year, month - 1, day);
  const today = new Date();

  let age = today.getFullYear() - birthDate.getFullYear();
  const hasBirthdayPassed =
    today.getMonth() > birthDate.getMonth() ||
    (today.getMonth() === birthDate.getMonth() &&
      today.getDate() >= birthDate.getDate());

  if (!hasBirthdayPassed) {
    age--;
  }

  // Склонение слова "год"
  const mod10 = age % 10;
  const mod100 = age % 100;

  let label;
  if (mod10 === 1 && mod100 !== 11) {
    label = 'год';
  } else if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) {
    label = 'года';
  } else {
    label = 'лет';
  }

  return `${age} ${label}`;
};
