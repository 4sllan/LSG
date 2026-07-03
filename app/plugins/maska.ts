import { vMaska } from 'maska/vue';
import type { MaskInputOptions } from 'maska';

/**
 * Definição dos perfis de máscaras do projeto.
 * Usamos 'as const' combinado com a tipagem Record para garantir autocompleto total.
 */
export const masks: Record<string, MaskInputOptions> = {
  telefone_fixo: {
    mask: ['(##) ####-####'],
    eager: true,
  },
  telefone: {
    mask: ['(##) #####-####', '(##) ####-####'],
    eager: true,
  },
  celular: {
    mask: ['(##) #####-####'],
    eager: true,
  },
  telefone_empresarial: {
    mask: ['#### ### ####'],
    eager: true,
  },
  cep: {
    mask: ['#####-###'],
    eager: true,
  },
  cpf: {
    mask: ['###.###.###-##'],
    eager: true,
  },
  cnpj: {
    mask: ['**.***.***/****-##'],
    tokens: {
      '*': { pattern: /[a-zA-Z0-9]/, transform: (chr) => chr.toUpperCase() },
    },
    eager: true,
  },
  rg: {
    mask: ['##.###.###-*'],
    eager: true,
  },
  cpf_cnpj: {
    mask: ['###.###.###-##', '**.***.***/****-##'],
    tokens: {
      '*': { pattern: /[a-zA-Z0-9]/, transform: (chr) => chr.toUpperCase() },
    },
    eager: true,
  },
  data: {
    mask: '##/##/####',
    eager: true,
  },
} as const;

export default defineNuxtPlugin((nuxtApp) => {
  // Registra a diretiva global v-maska para uso em inputs html comuns
  nuxtApp.vueApp.directive('maska', vMaska);
});
