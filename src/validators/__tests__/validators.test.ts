import {
  type Ref,
  reactive,
  ref,
} from 'vue';
import {
  describe,
  expect,
  it,
} from 'vitest';
import useVuelidate, {
  type ValidationArgs,
  type ValidationRule,
} from '@vuelidate/core';
import {
  bik,
  decimalNumber,
  digits,
  email,
  fileFormat,
  fileSize,
  fractionalNumber,
  inn,
  integerNumber,
  kpp,
  maxDate,
  maxLength,
  maxValue,
  minDate,
  minLength,
  minValue,
  ogrn,
  password,
  pattern,
  phone,
  positiveNumber,
  required,
  requiredIf,
  requiredTrue,
  requiredUnless,
  sameAs,
  snils,
  url,
} from '../index';

type Result = {
  valid: boolean;
  message: string;
};

// Гоняем правило через Vuelidate: так проверяются и `$params`, и текст сообщения.
async function run(rule: ValidationRule, value: unknown): Promise<Result> {
  const state = reactive({
    value,
  });
  const rules: ValidationArgs = {
    value: {
      rule,
    },
  };
  const v$ = useVuelidate(rules, state);

  await v$.value.$validate();

  return {
    valid: !v$.value.$invalid,
    message: String(v$.value.$errors[0]?.$message ?? ''),
  };
}

async function isValid(rule: ValidationRule, value: unknown): Promise<boolean> {
  return (await run(rule, value)).valid;
}

function makeFile(name: string, size: number): File {
  return new File([
    new Uint8Array(size),
  ], name);
}

describe('необязательное поле', () => {
  const rules: Record<string, ValidationRule> = {
    email,
    phone,
    url,
    digits,
    inn,
    kpp,
    ogrn,
    bik,
    snils,
    decimalNumber,
    integerNumber,
    positiveNumber,
    minValue: minValue(1),
    maxValue: maxValue(1),
    fractionalNumber: fractionalNumber(1),
    fileSize: fileSize(1),
    fileFormat: fileFormat([
      'jpg',
    ]),
    minDate: minDate('2030-01-01'),
    maxDate: maxDate('2000-01-01'),
    password: password(),
    pattern: pattern(/^a$/),
    sameAs: sameAs('a'),
  };

  it.each(Object.keys(rules))('%s пропускает пустое значение', async (name) => {
    for (const empty of [
      '',
      null,
      undefined,
      [],
    ]) {
      expect(await isValid(rules[name] as ValidationRule, empty)).toBe(true);
    }
  });
});

describe('required, requiredIf, requiredUnless, requiredTrue', () => {
  it('required отклоняет пробелы', async () => {
    expect(await run(required, '   ')).toEqual({
      valid: false,
      message: 'Обязательное поле',
    });
    expect(await isValid(required, 0)).toBe(true);
  });

  it('requiredIf и requiredUnless следят за условием', async () => {
    expect(await isValid(requiredIf(true), '')).toBe(false);
    expect(await isValid(requiredIf(false), '')).toBe(true);
    expect(await isValid(requiredUnless(true), '')).toBe(true);
    expect(await isValid(requiredUnless(false), '')).toBe(false);
  });

  it('requiredTrue принимает только true', async () => {
    expect(await isValid(requiredTrue, true)).toBe(true);
    expect(await isValid(requiredTrue, false)).toBe(false);
    expect(await isValid(requiredTrue, undefined)).toBe(false);
    expect((await run(requiredTrue, false)).message).toBe('Необходимо подтвердить');
  });
});

describe('числа', () => {
  it('integerNumber', async () => {
    expect(await isValid(integerNumber, 5)).toBe(true);
    expect(await isValid(integerNumber, '5')).toBe(true);
    expect(await isValid(integerNumber, '1 000')).toBe(true);
    expect(await isValid(integerNumber, '1.5')).toBe(false);
    expect(await isValid(integerNumber, '1,5')).toBe(false);
    expect(await isValid(integerNumber, 'abc')).toBe(false);
    expect(await isValid(integerNumber, '   ')).toBe(false);
  });

  it('positiveNumber', async () => {
    expect(await isValid(positiveNumber, 0.5)).toBe(true);
    expect(await isValid(positiveNumber, '0,5')).toBe(true);
    expect(await isValid(positiveNumber, 0)).toBe(false);
    expect(await isValid(positiveNumber, '-1')).toBe(false);
    expect(await isValid(positiveNumber, 'abc')).toBe(false);
  });

  it('maxValue и minValue включают границу и понимают запятую', async () => {
    expect(await isValid(maxValue(10), 10)).toBe(true);
    expect(await isValid(maxValue(10), '9,99')).toBe(true);
    expect(await isValid(maxValue(10), '10,01')).toBe(false);
    expect(await isValid(maxValue(10), 'abc')).toBe(false);
    expect(await isValid(minValue(10), 10)).toBe(true);
    expect(await isValid(minValue(10), '9,99')).toBe(false);
    expect(await isValid(minValue(10), 0)).toBe(false);
  });

  it('сообщения maxValue и minValue с разделителем тысяч', async () => {
    expect((await run(maxValue(1500), 2000)).message).toBe('Значение не должно превышать 1\xA0500');
    expect((await run(minValue(1500), 1)).message).toBe('Значение не должно быть меньше 1\xA0500');
  });

  it('fractionalNumber считает знаки после точки и запятой', async () => {
    expect(await isValid(fractionalNumber(2), '1.25')).toBe(true);
    expect(await isValid(fractionalNumber(2), '1,25')).toBe(true);
    expect(await isValid(fractionalNumber(2), '1,255')).toBe(false);
    expect(await isValid(fractionalNumber(2), 1.255)).toBe(false);
    expect(await isValid(fractionalNumber(2), 5)).toBe(true);
    expect(await isValid(fractionalNumber(2), 1e-7)).toBe(false);
    expect(await isValid(fractionalNumber(0), '1.5')).toBe(false);
  });

  it('fractionalNumber склоняет «знак»', async () => {
    expect((await run(fractionalNumber(1), '1.55')).message).toBe('Не более 1\xA0знака после запятой');
    expect((await run(fractionalNumber(2), '1.555')).message).toBe('Не более 2\xA0знаков после запятой');
  });

  it('digits и decimalNumber', async () => {
    expect(await isValid(digits, '0123')).toBe(true);
    expect(await isValid(digits, '12a')).toBe(false);
    expect(await isValid(digits, '-1')).toBe(false);
    expect(await isValid(decimalNumber, '1 000,5')).toBe(true);
    expect(await isValid(decimalNumber, -3)).toBe(true);
    expect(await isValid(decimalNumber, '1,2,3')).toBe(false);
    expect(await isValid(decimalNumber, 'abc')).toBe(false);
  });
});

describe('строки', () => {
  it('minLength и maxLength', async () => {
    expect(await isValid(minLength(3), 'abc')).toBe(true);
    expect(await isValid(minLength(3), 'ab')).toBe(false);
    expect(await isValid(maxLength(3), 'abc')).toBe(true);
    expect(await isValid(maxLength(3), 'abcd')).toBe(false);
  });

  it('maxLength склоняет «символ»', async () => {
    expect((await run(maxLength(1), 'ab')).message).toBe('Длина строки не должна превышать 1\xA0символа');
    expect((await run(maxLength(5), 'abcdef')).message).toBe('Длина строки не должна превышать 5\xA0символов');
  });

  it('pattern не запоминает позицию у флага g', async () => {
    const rule = pattern(/^\d+$/g, 'Только цифры');

    expect(await isValid(rule, '123')).toBe(true);
    expect(await isValid(rule, '123')).toBe(true);
    expect((await run(rule, 'a')).message).toBe('Только цифры');
  });

  it('sameAs читает цель при каждой проверке', async () => {
    const target: Ref<string> = ref('secret');
    const rule = sameAs(target);

    expect(await isValid(rule, 'secret')).toBe(true);
    expect(await isValid(rule, 'other')).toBe(false);
    target.value = 'other';
    expect(await isValid(rule, 'other')).toBe(true);
    expect(await isValid(sameAs(() => target.value), 'other')).toBe(true);
    expect((await run(rule, 'x')).message).toBe('Значения не совпадают');
  });

  it('password: требования и текст первой ошибки', async () => {
    expect(await isValid(password(), 'abcdefg1')).toBe(true);
    expect((await run(password(), 'abc1')).message).toBe('Пароль должен содержать не менее 8\xA0символов');
    expect((await run(password(), '12345678')).message).toBe('Пароль должен содержать букву');
    expect((await run(password(), 'abcdefgh')).message).toBe('Пароль должен содержать цифру');
    expect(await isValid(password(), 'пароль123')).toBe(true);
    expect(await isValid(password({
      digit: false,
    }), 'abcdefgh')).toBe(true);
    expect(await isValid(password({
      mixedCase: true,
    }), 'abcdefg1')).toBe(false);
    expect(await isValid(password({
      mixedCase: true,
    }), 'Abcdefg1')).toBe(true);
    expect(await isValid(password({
      special: true,
    }), 'abcdefg1')).toBe(false);
    expect(await isValid(password({
      special: true,
    }), 'abcdefg1!')).toBe(true);
    expect(await isValid(password({
      minLength: 12,
    }), 'abcdefg1')).toBe(false);
  });
});

describe('контакты', () => {
  it('email', async () => {
    for (const value of [
      'user@example.com',
      'first.last+tag@sub.example.co',
      'mail@мой-сайт.рф',
      'user@xn--e1afmkfd.xn--p1ai',
    ]) {
      expect(await isValid(email, value)).toBe(true);
    }

    for (const value of [
      'user',
      'user@',
      '@example.com',
      'user@example',
      'user@example.c',
      'user@exa mple.com',
      'user @example.com',
      'user@@example.com',
      'почта@example.com',
      'a..b@example.com',
      '.a@example.com',
      'user@-example.com',
      `${'a'.repeat(65)}@example.com`,
      `user@${'a'.repeat(250)}.com`,
      42,
    ]) {
      expect(await isValid(email, value)).toBe(false);
    }

    expect((await run(email, 'user')).message).toBe('Некорректный email');
  });

  it('phone: российские номера', async () => {
    for (const value of [
      '+7 (912) 345-67-89',
      // Значение маски `plugins.maskPhone`.
      '+7 912 345-67-89',
      '8 912 345 67 89',
      '79123456789',
      '9123456789',
      '+7(495)1234567',
      '8 800 555 35 35',
    ]) {
      expect(await isValid(phone, value)).toBe(true);
    }

    for (const value of [
      '+8 912 345 67 89',
      '+7 (912) 345-67-8',
      '+7 (912) ___-__-__',
      '1234567890',
      '+7 (012) 345-67-89',
      '912-345-67-89a',
      '++79123456789',
      '+7 912 345 67 89 12',
    ]) {
      expect(await isValid(phone, value)).toBe(false);
    }
  });

  it('url: только http и https с хостом', async () => {
    for (const value of [
      'https://example.com',
      'http://sub.example.com/path?query=1#hash',
      'http://localhost:3000',
      'HTTPS://EXAMPLE.COM',
    ]) {
      expect(await isValid(url, value)).toBe(true);
    }

    for (const value of [
      'example.com',
      'javascript:alert(1)',
      'ftp://example.com',
      'https://',
      'https://example',
      'https://exa mple.com',
      'https://example.',
      'http:example.com',
    ]) {
      expect(await isValid(url, value)).toBe(false);
    }
  });
});

describe('реквизиты', () => {
  it('inn: 10 и 12 цифр с контрольной суммой', async () => {
    expect(await isValid(inn, '7707083893')).toBe(true);
    expect(await isValid(inn, '500100732259')).toBe(true);
    expect(await isValid(inn, 7707083893)).toBe(true);
    expect(await isValid(inn, '7707083894')).toBe(false);
    expect(await isValid(inn, '500100732258')).toBe(false);
    expect(await isValid(inn, '500100732269')).toBe(false);
    expect(await isValid(inn, '770708389')).toBe(false);
    expect(await isValid(inn, '77070838931')).toBe(false);
    expect(await isValid(inn, '77070838a3')).toBe(false);
  });

  it('snils: контрольное число и разделители', async () => {
    expect(await isValid(snils, '11223344595')).toBe(true);
    expect(await isValid(snils, '112-233-445 95')).toBe(true);
    expect(await isValid(snils, '112-233-445 96')).toBe(false);
    expect(await isValid(snils, '1122334459')).toBe(false);
    expect(await isValid(snils, '112-233-445 9a')).toBe(false);
    // Суммы 100, 101 и кратная 101 дают контрольное число 00.
    expect(await isValid(snils, '00200989800')).toBe(true);
    expect(await isValid(snils, '00200999600')).toBe(true);
    expect(await isValid(snils, '00389998900')).toBe(true);
    expect(await isValid(snils, '00200989801')).toBe(false);
    // Номера до 001-001-998 контрольного числа не имеют.
    expect(await isValid(snils, '00100199877')).toBe(true);
  });

  it('ogrn: ОГРН и ОГРНИП', async () => {
    expect(await isValid(ogrn, '1027700132195')).toBe(true);
    expect(await isValid(ogrn, '304500116000157')).toBe(true);
    expect(await isValid(ogrn, '1027700132196')).toBe(false);
    expect(await isValid(ogrn, '304500116000158')).toBe(false);
    expect(await isValid(ogrn, '102770013219')).toBe(false);
    expect(await isValid(ogrn, '10277001321950')).toBe(false);
  });

  it('kpp и bik', async () => {
    expect(await isValid(kpp, '770701001')).toBe(true);
    expect(await isValid(kpp, '7707AB001')).toBe(true);
    expect(await isValid(kpp, '77070100')).toBe(false);
    expect(await isValid(kpp, '7707ab001')).toBe(false);
    expect(await isValid(bik, '044525225')).toBe(true);
    expect(await isValid(bik, '014525225')).toBe(false);
    expect(await isValid(bik, '04452522')).toBe(false);
  });
});

describe('даты', () => {
  it('minDate сравнивает по дням', async () => {
    const rule = minDate('2024-05-10');

    expect(await isValid(rule, new Date(
      2024,
      4,
      10,
      0,
      0,
    ))).toBe(true);
    expect(await isValid(rule, new Date(
      2024,
      4,
      10,
      23,
      59,
    ))).toBe(true);
    expect(await isValid(rule, new Date(
      2024,
      4,
      9,
      23,
      59,
    ))).toBe(false);
    expect(await isValid(rule, 'not a date')).toBe(false);
    expect((await run(rule, new Date(
      2020,
      0,
      1,
    ))).message).toBe('Дата не может быть раньше 10.05.2024');
  });

  it('minDate и maxDate читают строки `дд.мм.гггг` и `гггг.мм.дд`, не путая день и месяц', async () => {
    const min = minDate('2024-05-10');
    const max = maxDate('10.05.2024');

    expect(await isValid(min, '10.05.2024')).toBe(true);
    expect(await isValid(min, '09.05.2024')).toBe(false);
    expect(await isValid(min, '2024.05.10')).toBe(true);
    expect(await isValid(min, '2024.05.09')).toBe(false);
    // 05.10.2024 — это 5 октября, а не 10 мая.
    expect(await isValid(max, '05.10.2024')).toBe(false);
    expect(await isValid(max, '10.05.2024')).toBe(true);
    expect(await isValid(max, '31.02.2024')).toBe(false);
    expect((await run(max, '11.05.2024')).message).toBe('Дата не может быть позже 10.05.2024');
  });

  it('maxDate сравнивает по дням', async () => {
    const rule = maxDate(new Date(
      2024,
      4,
      10,
    ));

    expect(await isValid(rule, new Date(
      2024,
      4,
      10,
      23,
      59,
    ))).toBe(true);
    expect(await isValid(rule, new Date(
      2024,
      4,
      11,
      0,
      0,
    ))).toBe(false);
    expect((await run(rule, new Date(
      2030,
      0,
      1,
    ))).message).toBe('Дата не может быть позже 10.05.2024');
  });

  it('диапазон: проверяется каждый конец, пустой конец пропускается', async () => {
    const rule = minDate(new Date(
      2024,
      0,
      1,
    ));

    expect(await isValid(rule, [
      new Date(
        2024,
        1,
        1,
      ),
      new Date(
        2024,
        2,
        1,
      ),
    ])).toBe(true);
    expect(await isValid(rule, [
      new Date(
        2023,
        1,
        1,
      ),
      new Date(
        2024,
        2,
        1,
      ),
    ])).toBe(false);
    expect(await isValid(rule, [
      new Date(
        2024,
        1,
        1,
      ),
      null,
    ])).toBe(true);
  });
});

describe('файлы', () => {
  it('fileSize принимает File, число, data URL и массив', async () => {
    const rule = fileSize(10);

    expect(await isValid(rule, makeFile('a.txt', 10))).toBe(true);
    expect(await isValid(rule, makeFile('a.txt', 11))).toBe(false);
    expect(await isValid(rule, 10)).toBe(true);
    expect(await isValid(rule, '11')).toBe(false);
    expect(await isValid(rule, [
      makeFile('a.txt', 5),
      makeFile('b.txt', 11),
    ])).toBe(false);
    // 'aGVsbG8=' — «hello», пять байт.
    expect(await isValid(rule, 'data:text/plain;base64,aGVsbG8=')).toBe(true);
    expect(await isValid(fileSize(4), 'data:text/plain;base64,aGVsbG8=')).toBe(false);
    expect(await isValid(rule, 'not a size')).toBe(false);
  });

  it('fileSize: лимит по умолчанию и сообщение в человеческих единицах', async () => {
    expect(await isValid(fileSize(), 1024 * 1024 * 50)).toBe(true);
    expect(await isValid(fileSize(), 1024 * 1024 * 50 + 1)).toBe(false);
    expect((await run(fileSize(), 1024 * 1024 * 51)).message).toBe('Размер файла не должен превышать 50\xA0МБ');
    expect((await run(fileSize(1536), 2000)).message).toBe('Размер файла не должен превышать 1,5\xA0КБ');
    expect((await run(fileSize(512), 600)).message).toBe('Размер файла не должен превышать 512\xA0Б');
  });

  it('fileFormat принимает File, имя и массив, без учёта регистра', async () => {
    const rule = fileFormat([
      'jpg',
      '.PNG',
    ]);

    expect(await isValid(rule, 'photo.jpg')).toBe(true);
    expect(await isValid(rule, 'PHOTO.JPG')).toBe(true);
    expect(await isValid(rule, 'photo.png')).toBe(true);
    expect(await isValid(rule, makeFile('photo.png', 1))).toBe(true);
    expect(await isValid(rule, 'photo.gif')).toBe(false);
    expect(await isValid(rule, 'jpg')).toBe(false);
    expect(await isValid(rule, '.jpg')).toBe(false);
    expect(await isValid(rule, 'photo.jpg.exe')).toBe(false);
    expect(await isValid(rule, [
      'a.jpg',
      makeFile('b.gif', 1),
    ])).toBe(false);
    expect(await isValid(rule, 42)).toBe(false);
  });

  it('fileFormat понимает составное расширение и показывает список в сообщении', async () => {
    expect(await isValid(fileFormat([
      'tar.gz',
    ]), 'backup.tar.gz')).toBe(true);
    expect(await isValid(fileFormat([
      'tar.gz',
    ]), 'backup.gz')).toBe(false);
    expect((await run(fileFormat([
      'jpg',
      '.PNG',
    ]), 'a.gif')).message).toBe('Допустимые форматы: jpg, png');
  });
});
