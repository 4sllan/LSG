<script setup lang="ts">
import { ref, computed } from 'vue'

const base = ref('7,14,16,21,33,58')
const current = ref('14,19,42,45,48,54')
const seed = ref(7)

const parseNumbers = (value: string) =>
    value
        .split(',')
        .map(v => Number(v.trim()))
        .filter(v => !Number.isNaN(v))

const result = computed(() => {
  const baseNumbers = parseNumbers(base.value)
  const currentNumbers = parseNumbers(current.value)

  if (baseNumbers.length !== 6 || currentNumbers.length !== 6) {
    return {
      rows: [],
      final: []
    }
  }

  const used = new Set<number>()

  const rows = currentNumbers.map((currentNumber, index) => {
    const increment = baseNumbers[index]

    let value =
        ((currentNumber + increment * seed.value + (index + 1) ** 2 - 1) % 60) + 1

    while (used.has(value)) {
      value++
      if (value > 60) value = 1
    }

    used.add(value)

    return {
      position: index + 1,
      current: currentNumber,
      increment,
      formula: `((${currentNumber} + ${increment} × ${seed.value} + ${(index + 1) ** 2} - 1) % 60) + 1`,
      result: value
    }
  })

  const final = [...used].sort((a, b) => a - b)

  return {
    rows,
    final
  }
})
</script>

<template>
  <div class="min-h-screen bg-surface-100 p-8">
    <div class="mx-auto max-w-6xl">

      <Card>

        <template #title>
          Lottery Sequence Generator
        </template>

        <template #subtitle>
          Vue + PrimeVue + Tailwind
        </template>

        <template #content>

          <div class="grid gap-4 md:grid-cols-3">

            <div>
              <label class="mb-2 block font-semibold">
                Jogo Base
              </label>

              <InputText
                  v-model="base"
                  class="w-full"
              />
            </div>

            <div>
              <label class="mb-2 block font-semibold">
                Jogo Atual
              </label>

              <InputText
                  v-model="current"
                  class="w-full"
              />
            </div>

            <div>
              <label class="mb-2 block font-semibold">
                Seed (X)
              </label>

              <InputNumber
                  v-model="seed"
                  :min="1"
                  :max="999"
                  class="w-full"
              />
            </div>

          </div>

          <Divider />

          <DataTable
              :value="result.rows"
              stripedRows
              showGridlines
          >

            <Column
                field="position"
                header="#"
            />

            <Column
                field="current"
                header="Atual"
            />

            <Column
                field="increment"
                header="Incremento"
            />

            <Column
                field="formula"
                header="Fórmula"
            />

            <Column
                field="result"
                header="Resultado"
            />

          </DataTable>

          <Divider />

          <Card>

            <template #title>
              Jogo Gerado
            </template>

            <template #content>

              <div class="flex flex-wrap gap-4">

                <Chip
                    v-for="n in result.final"
                    :key="n"
                    :label="String(n).padStart(2,'0')"
                    class="text-xl px-5 py-4"
                />

              </div>

            </template>

          </Card>

        </template>

      </Card>

    </div>
  </div>
</template>