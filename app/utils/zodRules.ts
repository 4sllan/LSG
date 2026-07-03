import { z } from 'zod';

// ==========================================
// FUNÇÕES AUXILIARES DE VALIDAÇÃO PURA
// ==========================================

const validateCPF = (cpf: string): boolean => {
  const cleanCpf = cpf.replace(/\D/g, '');
  if (cleanCpf.length !== 11 || /^(\d)\1{10}$/.test(cleanCpf)) return false;

  const calculateDigit = (digits: string, factor: number) => {
    let total = 0;
    for (let i = 0; i < factor - 1; i++) {
      total += parseInt(digits[i]) * (factor - i);
    }
    const remainder = (total * 10) % 11;
    return remainder === 10 ? 0 : remainder;
  };

  return (
    calculateDigit(cleanCpf, 10) === parseInt(cleanCpf[9]) &&
    calculateDigit(cleanCpf, 11) === parseInt(cleanCpf[10])
  );
};

const validateCNPJ = (cnpj: string): boolean => {
  // 1. Remove a formatação mantendo letras e números, e força caixa alta
  const cleanCnpj = cnpj.replace(/[^a-zA-Z0-9]/g, '').toUpperCase();

  // 2. Valida o tamanho (precisa ter 14 caracteres)
  if (cleanCnpj.length !== 14) return false;

  // 3. Evita sequências idênticas conhecidas (ex: "00000000000000")
  if (/^([A-Z0-9])\1+$/.test(cleanCnpj)) return false;

  // Função auxiliar para calcular o valor de cada caractere conforme regra da RFB
  // (Código ASCII do caractere - 48)
  const getCharacterValue = (char: string): number => {
    return char.charCodeAt(0) - 48;
  };

  // 4. Cálculo do Primeiro Dígito Verificador
  let soma = 0;
  let peso = 5;
  for (let i = 0; i < 12; i++) {
    soma += getCharacterValue(cleanCnpj[i]) * peso;
    peso = peso === 2 ? 9 : peso - 1;
  }
  let resto = soma % 11;
  let primeiroDigito = resto < 2 ? 0 : 11 - resto;

  if (parseInt(cleanCnpj[12]) !== primeiroDigito) return false;

  // 5. Cálculo do Segundo Dígito Verificador
  soma = 0;
  peso = 6;
  for (let i = 0; i < 13; i++) {
    soma += getCharacterValue(cleanCnpj[i]) * peso;
    peso = peso === 2 ? 9 : peso - 1;
  }
  resto = soma % 11;
  let segundoDigito = resto < 2 ? 0 : 11 - resto;

  return parseInt(cleanCnpj[13]) === segundoDigito;
};

const parseAndValidateDate = (value: string): { isValid: boolean; isFuture: boolean } => {
  const regex = /^\d{2}\/\d{2}\/\d{4}$/;
  if (!regex.test(value)) return { isValid: false, isFuture: false };

  const [day, month, year] = value.split('/').map(Number);
  const date = new Date(year, month - 1, day);

  const isValid =
    date.getDate() === day && date.getMonth() === month - 1 && date.getFullYear() === year;

  const isFuture = date > new Date();
  return { isValid, isFuture };
};

// ==========================================
// REGRAS DEFINITIVAS DO ZOD (Auto-importadas)
// ==========================================

/**
 * Validação de CPF Obrigatório e Válido.
 */
export const zCpf = z
  .string({ required_error: 'O CPF é obrigatório' })
  .min(1, 'O CPF é obrigatório')
  .refine((val) => validateCPF(val), {
    message: 'O CPF informado é inválido',
  });

/**
 * Validação de CPF Opcional (Aceita vazio, mas se preencher valida).
 */
export const zCpfOptional = z
  .string()
  .optional()
  .or(z.literal(''))
  .refine((val) => !val || validateCPF(val), {
    message: 'O CPF informado é inválido',
  });

/**
 * Validação de CNPJ Obrigatório.
 */
export const zCnpj = z
  .string({ required_error: 'O CNPJ é obrigatório' })
  .min(1, 'O CNPJ é obrigatório')
  .refine((val) => validateCNPJ(val), {
    message: 'CNPJ inválido.',
  });

/**
 * Validação de CNPJ Opcional (Aceita vazio, mas se preencher valida).
 */
export const zCnpjOptional = z
  .string()
  .optional()
  .or(z.literal(''))
  .refine((val) => !val || validateCNPJ(val), {
    message: 'CNPJ inválido.',
  });

/**
 * Validação de CPF ou CNPJ Obrigatório baseado no tamanho numérico.
 */
export const zCpfCnpj = z
  .string({ required_error: 'O documento é obrigatório' })
  .min(1, 'O documento é obrigatório')
  .refine(
    (val) => {
      const clean = val.replace(/\D/g, '');
      if (clean.length === 11) return validateCPF(clean);
      if (clean.length === 14) return validateCNPJ(clean);
      return false;
    },
    {
      message: 'Documento inválido. Informe um CPF ou CNPJ válido.',
    }
  );

/**
 * Validação de Data de Nascimento Obrigatória (Passado e Válida).
 */
export const zBirthdate = z
  .string({ required_error: 'A data de nascimento é obrigatória' })
  .min(1, 'A data de nascimento é obrigatória')
  .refine(
    (val) => {
      const { isValid, isFuture } = parseAndValidateDate(val);
      return isValid && !isFuture;
    },
    {
      message: 'A data de nascimento informada é inválida',
    }
  );

/**
 * Validação de Data que não permite o futuro (Passado ou Hoje).
 */
export const zPastOrToday = z
  .string({ required_error: 'A data é obrigatória' })
  .min(1, 'A data é obrigatória')
  .refine(
    (val) => {
      const { isValid, isFuture } = parseAndValidateDate(val);
      return isValid && !isFuture;
    },
    {
      message: 'A data não pode estar no futuro',
    }
  );

/**
 * Validação de Booleano obrigatório.
 */
export const zRequiredBoolean = z.boolean({
  required_error: 'Este campo é obrigatório',
  invalid_type_error: 'Este campo é obrigatório',
});

/**
 * Validação de Telefone Fixo ou Celular Mascarado.
 */
export const zPhone = z
  .string({ required_error: 'O telefone é obrigatório' })
  .min(1, 'O telefone é obrigatório')
  .refine((val) => /^\(\d{2}\)\s?\d{4,5}-\d{4}$/.test(val), {
    message: 'Telefone inválido',
  });

/**
 * Validação de link direto de API ou Encurtador do WhatsApp.
 */
export const zWhatsappLink = z
  .string({ required_error: 'O link do WhatsApp é obrigatório' })
  .min(1, 'O link do WhatsApp é obrigatório')
  .refine(
    (val) => /^(https?:\/\/)?(api\.whatsapp\.com\/send\?phone=|wa\.me\/)\d{10,15}/.test(val),
    {
      message: 'Insira um link válido do WhatsApp.',
    }
  );
