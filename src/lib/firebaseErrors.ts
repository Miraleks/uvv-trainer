export interface LocalizedMessage {
  de: string;
  ru: string;
}

const AUTH_ERROR_MAP: Record<string, LocalizedMessage> = {
  'auth/invalid-email': {
    de: 'Bitte geben Sie eine gültige E-Mail-Adresse ein.',
    ru: 'Введите корректный адрес электронной почты.',
  },
  'auth/missing-email': {
    de: 'Bitte geben Sie Ihre E-Mail-Adresse ein.',
    ru: 'Введите адрес электронной почты.',
  },
  'auth/missing-password': {
    de: 'Bitte geben Sie ein Passwort ein.',
    ru: 'Введите пароль.',
  },
  'auth/invalid-credential': {
    de: 'E-Mail oder Passwort ist falsch.',
    ru: 'Неверный адрес почты или пароль.',
  },
  'auth/user-not-found': {
    de: 'Kein Konto mit dieser E-Mail-Adresse gefunden.',
    ru: 'Аккаунт с таким адресом почты не найден.',
  },
  'auth/wrong-password': {
    de: 'Das eingegebene Passwort ist falsch.',
    ru: 'Введён неверный пароль.',
  },
  'auth/email-already-in-use': {
    de: 'Diese E-Mail-Adresse ist bereits registriert.',
    ru: 'Этот адрес почты уже зарегистрирован.',
  },
  'auth/weak-password': {
    de: 'Das Passwort muss mindestens 6 Zeichen lang sein.',
    ru: 'Пароль должен содержать не менее 6 символов.',
  },
  'auth/too-many-requests': {
    de: 'Zu viele Versuche. Bitte warten Sie kurz und versuchen Sie es erneut.',
    ru: 'Слишком много попыток. Подождите немного и попробуйте снова.',
  },
  'auth/network-request-failed': {
    de: 'Netzwerkfehler. Bitte überprüfen Sie Ihre Internetverbindung.',
    ru: 'Ошибка сети. Проверьте подключение к интернету.',
  },
  'auth/user-disabled': {
    de: 'Dieses Konto wurde deaktiviert.',
    ru: 'Этот аккаунт был отключён.',
  },
  'auth/operation-not-allowed': {
    de: 'E-Mail/Passwort-Anmeldung ist in Firebase nicht aktiviert.',
    ru: 'Вход по почте и паролю не включён в настройках Firebase.',
  },
  'auth/invalid-api-key': {
    de: 'Ungültige Firebase-Konfiguration (API-Key).',
    ru: 'Некорректная конфигурация Firebase (API-ключ).',
  },
};

export function getFirebaseErrorMessage(error: unknown): LocalizedMessage {
  if (error && typeof error === 'object' && 'code' in error) {
    const code = String((error as { code?: unknown }).code ?? '');
    if (AUTH_ERROR_MAP[code]) {
      return AUTH_ERROR_MAP[code];
    }
    if (code === 'permission-denied') {
      return {
        de: 'Kein Zugriff auf Cloud-Daten (Firestore-Regeln prüfen).',
        ru: 'Нет доступа к облачным данным (проверьте правила Firestore).',
      };
    }
    if (code === 'unavailable') {
      return {
        de: 'Cloud-Dienst momentan nicht erreichbar. Daten bleiben lokal gespeichert.',
        ru: 'Облачный сервис временно недоступен. Данные сохранены локально.',
      };
    }
  }

  return {
    de: 'Ein unerwarteter Fehler ist aufgetreten. Bitte versuchen Sie es erneut.',
    ru: 'Произошла непредвиденная ошибка. Попробуйте ещё раз.',
  };
}
