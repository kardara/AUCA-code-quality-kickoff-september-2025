export const forbiddenPasswords = ["amG84h6yeQ", "mc9Q20pdjH", "jnT6Q2f8U5"];

const isLenght10 = (password) => String(password).length === 10;

const hasDigit = (password) => /\d/.test(password);

const hasOnlyLettersAndDigits = (password) => /^[A-Za-z0-9]+$/.test(password);

const hasLowerAndUper = (password) =>
  /[A-Z]/.test(password) && /[a-z]/.test(password);

function hasNoSequentialNumbers(password) {
  for (let i = 0; i < password.length - 2; i++) {
    const firstElement = password.charCodeAt(i);
    const secondElement = password.charCodeAt(i + 1);
    const thirdElement = password.charCodeAt(i + 2);
    
    if (
      /\d/.test(password[i]) &&
      /\d/.test(password[i + 1]) &&
      /\d/.test(password[i + 2])
    ) {
      if (secondElement === firstElement + 1 && thirdElement === secondElement + 1) return false;
      if (secondElement === firstElement - 1 && thirdElement === secondElement - 1) return false;
    }
  }

  return true;
}

const hasNotforbiddenPasswords = (password) =>
  !forbiddenPasswords.includes(password);

const hasAtLeast4DifferentChars = (password) => {
  let uniq = new Set(password.split(""));

  return uniq.size >= 4;
};

export default function isValidPassword(password = "") {
  let strPass = String(password);

  return (
    isLenght10(strPass) &&
    hasOnlyLettersAndDigits(strPass) &&
    hasLowerAndUper(strPass) &&
    hasNoSequentialNumbers(password) &&
    hasNotforbiddenPasswords(strPass) &&
    hasDigit(password) &&
    hasAtLeast4DifferentChars(password)
  );
}
